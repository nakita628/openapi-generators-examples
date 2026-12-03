import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEmojiQueryKey() {
  return ['emoji', '/emoji'] as const
}

export function getEmojiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(options?: Parameters<typeof client.emoji.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmojiQueryKey>
  >({
    queryKey: getEmojiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emoji.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEmoji<
  TData = Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEmojiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emoji.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmojiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChatQueryKey(options: Parameters<typeof client.chat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat', keyArgs] as const
}

export function getChatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(options: Parameters<typeof client.chat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatQueryKey>
  >({
    queryKey: getChatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChat<
  TData = Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostChatRegisterMutationKey() {
  return ['chat', '/chat/register', 'POST'] as const
}

export function getPostChatRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.register.post>[0]
      options?: Parameters<typeof client.chat.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChatRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.register.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.register.post>[0]
            options?: Parameters<typeof client.chat.register.post>[1]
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
    const mutationDefaults = getPostChatRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsChatRegisterMutationKey() {
  return ['chat', '/chat/register', 'OPTIONS'] as const
}

export function getOptionsChatRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.register.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.register.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.chat.register.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsChatRegisterMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.chat.register.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsChatRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.register.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.register.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.chat.register.options>[0] },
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
    const mutationDefaults = getOptionsChatRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostChatMessagevisibilityMutationKey() {
  return ['chat', '/chat/messagevisibility', 'POST'] as const
}

export function getPostChatMessagevisibilityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.messagevisibility.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.chat.messagevisibility.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.chat.messagevisibility.post>[0]
      options: Parameters<typeof client.chat.messagevisibility.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatMessagevisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.messagevisibility.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChatMessagevisibility<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.messagevisibility.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.messagevisibility.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.chat.messagevisibility.post>[0]
            options: Parameters<typeof client.chat.messagevisibility.post>[1]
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
    const mutationDefaults = getPostChatMessagevisibilityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostChatUsersSetenabledMutationKey() {
  return ['chat', '/chat/users/setenabled', 'POST'] as const
}

export function getPostChatUsersSetenabledMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.setenabled.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.users.setenabled.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.users.setenabled.post>[0]
      options: Parameters<typeof client.chat.users.setenabled.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatUsersSetenabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.users.setenabled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChatUsersSetenabled<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.setenabled.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.users.setenabled.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.chat.users.setenabled.post>[0]
            options: Parameters<typeof client.chat.users.setenabled.post>[1]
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
    const mutationDefaults = getPostChatUsersSetenabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getYpQueryKey() {
  return ['yp', '/yp'] as const
}

export function getYpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.yp.get>>['error'], null>,
>(options?: Parameters<typeof client.yp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYpQueryKey>
  >({
    queryKey: getYpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.yp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createYp<
  TData = Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.yp.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getYpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.yp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getYpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSocialplatformsQueryKey() {
  return ['socialplatforms', '/socialplatforms'] as const
}

export function getSocialplatformsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.socialplatforms.get>>['error'], null>,
>(options?: Parameters<typeof client.socialplatforms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSocialplatformsQueryKey>
  >({
    queryKey: getSocialplatformsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.socialplatforms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSocialplatforms<
  TData = Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.socialplatforms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSocialplatformsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.socialplatforms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSocialplatformsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVideoVariantsQueryKey() {
  return ['video', '/video/variants'] as const
}

export function getVideoVariantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.video.variants.get>>['error'], null>,
>(options?: Parameters<typeof client.video.variants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVideoVariantsQueryKey>
  >({
    queryKey: getVideoVariantsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.video.variants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVideoVariants<
  TData = Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.video.variants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVideoVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.video.variants.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideoVariantsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPingQueryKey>
  >({
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRemotefollowMutationKey() {
  return ['remotefollow', '/remotefollow', 'POST'] as const
}

export function getPostRemotefollowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.remotefollow.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.remotefollow.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.remotefollow.post>[0]
      options?: Parameters<typeof client.remotefollow.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemotefollowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remotefollow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRemotefollow<
  TError = Exclude<Awaited<ReturnType<typeof client.remotefollow.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.remotefollow.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.remotefollow.post>[0]
            options?: Parameters<typeof client.remotefollow.post>[1]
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
    const mutationDefaults = getPostRemotefollowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFollowersQueryKey(options?: Parameters<typeof client.followers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['followers', '/followers', keyArgs] as const
}

export function getFollowersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.followers.get>>['error'], null>,
>(options?: Parameters<typeof client.followers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFollowersQueryKey>
  >({
    queryKey: getFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFollowers<
  TData = Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.followers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.followers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFollowersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsCmcdQueryKey(options?: Parameters<typeof client.metrics.cmcd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/cmcd', keyArgs] as const
}

export function getMetricsCmcdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.cmcd.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsCmcdQueryKey>
  >({
    queryKey: getMetricsCmcdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.cmcd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsCmcd<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsCmcdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.cmcd.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsCmcdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMetricsCmcdMutationKey() {
  return ['metrics', '/metrics/cmcd', 'POST'] as const
}

export function getPostMetricsCmcdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metrics.cmcd.post>[0]
      options?: Parameters<typeof client.metrics.cmcd.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsCmcdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.cmcd.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetricsCmcd<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.cmcd.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metrics.cmcd.post>[0]
            options?: Parameters<typeof client.metrics.cmcd.post>[1]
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
    const mutationDefaults = getPostMetricsCmcdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsMetricsCmcdMutationKey() {
  return ['metrics', '/metrics/cmcd', 'OPTIONS'] as const
}

export function getOptionsMetricsCmcdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.metrics.cmcd.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsMetricsCmcdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.metrics.cmcd.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsMetricsCmcd<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.cmcd.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.metrics.cmcd.options>[0] },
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
    const mutationDefaults = getOptionsMetricsCmcdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetricsPlaybackMutationKey() {
  return ['metrics', '/metrics/playback', 'POST'] as const
}

export function getPostMetricsPlaybackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.playback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.playback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metrics.playback.post>[0]
      options?: Parameters<typeof client.metrics.playback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsPlaybackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.playback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetricsPlayback<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.playback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.playback.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metrics.playback.post>[0]
            options?: Parameters<typeof client.metrics.playback.post>[1]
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
    const mutationDefaults = getPostMetricsPlaybackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNotificationsRegisterMutationKey() {
  return ['notifications', '/notifications/register', 'POST'] as const
}

export function getPostNotificationsRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.register.post>[0]
      options: Parameters<typeof client.notifications.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.register.post>[0]
            options: Parameters<typeof client.notifications.register.post>[1]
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
    const mutationDefaults = getPostNotificationsRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminStatusQueryKey() {
  return ['admin', '/admin/status'] as const
}

export function getAdminStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStatusQueryKey>
  >({
    queryKey: getAdminStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminStatus<
  TData = Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminStatusMutationKey() {
  return ['admin', '/admin/status', 'OPTIONS'] as const
}

export function getOptionsAdminStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.status.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.status.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminStatusMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.status.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.status.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.admin.status.options>[0] },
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
    const mutationDefaults = getOptionsAdminStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminDisconnectMutationKey() {
  return ['admin', '/admin/disconnect', 'POST'] as const
}

export function getPostAdminDisconnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disconnect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.disconnect.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.disconnect.post>[0]
      options?: Parameters<typeof client.admin.disconnect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDisconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.disconnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminDisconnect<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disconnect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.disconnect.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.disconnect.post>[0]
            options?: Parameters<typeof client.admin.disconnect.post>[1]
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
    const mutationDefaults = getPostAdminDisconnectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminDisconnectMutationKey() {
  return ['admin', '/admin/disconnect', 'OPTIONS'] as const
}

export function getOptionsAdminDisconnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disconnect.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.disconnect.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.disconnect.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminDisconnectMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.disconnect.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminDisconnect<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disconnect.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.disconnect.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.disconnect.options>[0] },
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
    const mutationDefaults = getOptionsAdminDisconnectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminServerconfigQueryKey() {
  return ['admin', '/admin/serverconfig'] as const
}

export function getAdminServerconfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.serverconfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.serverconfig.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.serverconfig.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminServerconfigQueryKey>
  >({
    queryKey: getAdminServerconfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.serverconfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminServerconfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.serverconfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.serverconfig.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminServerconfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.serverconfig.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminServerconfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminServerconfigMutationKey() {
  return ['admin', '/admin/serverconfig', 'OPTIONS'] as const
}

export function getOptionsAdminServerconfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.serverconfig.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.serverconfig.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminServerconfigMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.serverconfig.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminServerconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.serverconfig.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.serverconfig.options>[0] },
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
    const mutationDefaults = getOptionsAdminServerconfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminViewersOverTimeQueryKey(
  options?: Parameters<typeof client.admin.viewersOverTime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/viewersOverTime', keyArgs] as const
}

export function getAdminViewersOverTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.viewersOverTime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewersOverTimeQueryKey>
  >({
    queryKey: getAdminViewersOverTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.viewersOverTime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminViewersOverTime<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminViewersOverTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.viewersOverTime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminViewersOverTimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminViewersOverTimeMutationKey() {
  return ['admin', '/admin/viewersOverTime', 'OPTIONS'] as const
}

export function getOptionsAdminViewersOverTimeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.viewersOverTime.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminViewersOverTimeMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.viewersOverTime.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminViewersOverTime<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.viewersOverTime.options>[0] },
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
    const mutationDefaults = getOptionsAdminViewersOverTimeMutationOptions<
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

export function getAdminViewersQueryKey() {
  return ['admin', '/admin/viewers'] as const
}

export function getAdminViewersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.viewers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewersQueryKey>
  >({
    queryKey: getAdminViewersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.viewers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminViewers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminViewersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.viewers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminViewersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminViewersMutationKey() {
  return ['admin', '/admin/viewers', 'OPTIONS'] as const
}

export function getOptionsAdminViewersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.viewers.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminViewersMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.viewers.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminViewers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.viewers.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.viewers.options>[0] },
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
    const mutationDefaults = getOptionsAdminViewersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminViewersPlaybackQueryKey() {
  return ['admin', '/admin/viewers/playback'] as const
}

export function getAdminViewersPlaybackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.viewers.playback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.viewers.playback.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewersPlaybackQueryKey>
  >({
    queryKey: getAdminViewersPlaybackQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.viewers.playback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminViewersPlayback<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.viewers.playback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.viewers.playback.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminViewersPlaybackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.viewers.playback.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminViewersPlaybackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminViewersPlaybackMutationKey() {
  return ['admin', '/admin/viewers/playback', 'OPTIONS'] as const
}

export function getOptionsAdminViewersPlaybackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.viewers.playback.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.viewers.playback.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.viewers.playback.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminViewersPlaybackMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.viewers.playback.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminViewersPlayback<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.viewers.playback.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.viewers.playback.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.viewers.playback.options>[0] },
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
    const mutationDefaults = getOptionsAdminViewersPlaybackMutationOptions<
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

export function getAdminHardwarestatsQueryKey() {
  return ['admin', '/admin/hardwarestats'] as const
}

export function getAdminHardwarestatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.hardwarestats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.hardwarestats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminHardwarestatsQueryKey>
  >({
    queryKey: getAdminHardwarestatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.hardwarestats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminHardwarestats<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.hardwarestats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.hardwarestats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminHardwarestatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.hardwarestats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminHardwarestatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminHardwarestatsMutationKey() {
  return ['admin', '/admin/hardwarestats', 'OPTIONS'] as const
}

export function getOptionsAdminHardwarestatsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.hardwarestats.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.hardwarestats.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminHardwarestatsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.hardwarestats.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminHardwarestats<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.hardwarestats.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.hardwarestats.options>[0] },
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
    const mutationDefaults = getOptionsAdminHardwarestatsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminChatClientsQueryKey() {
  return ['admin', '/admin/chat/clients'] as const
}

export function getAdminChatClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.chat.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.chat.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminChatClientsQueryKey>
  >({
    queryKey: getAdminChatClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.chat.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminChatClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.clients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminChatClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.chat.clients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminChatClientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminChatClientsMutationKey() {
  return ['admin', '/admin/chat/clients', 'OPTIONS'] as const
}

export function getOptionsAdminChatClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.chat.clients.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.clients.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatClientsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.clients.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.clients.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.clients.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatClientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminChatMessagesQueryKey() {
  return ['admin', '/admin/chat/messages'] as const
}

export function getAdminChatMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.chat.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.chat.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminChatMessagesQueryKey>
  >({
    queryKey: getAdminChatMessagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.chat.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminChatMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminChatMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.chat.messages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminChatMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminChatMessagesMutationKey() {
  return ['admin', '/admin/chat/messages', 'OPTIONS'] as const
}

export function getOptionsAdminChatMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.messages.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.messages.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatMessagesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.messages.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.messages.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.messages.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminChatMessagevisibilityMutationKey() {
  return ['admin', '/admin/chat/messagevisibility', 'POST'] as const
}

export function getPostAdminChatMessagevisibilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.chat.messagevisibility.post>[0]
      options?: Parameters<typeof client.admin.chat.messagevisibility.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminChatMessagevisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.chat.messagevisibility.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.chat.messagevisibility.post>[0]
            options?: Parameters<typeof client.admin.chat.messagevisibility.post>[1]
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
    const mutationDefaults = getPostAdminChatMessagevisibilityMutationOptions<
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

export function getOptionsAdminChatMessagevisibilityMutationKey() {
  return ['admin', '/admin/chat/messagevisibility', 'OPTIONS'] as const
}

export function getOptionsAdminChatMessagevisibilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.messagevisibility.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatMessagevisibilityMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.messagevisibility.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.messagevisibility.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatMessagevisibilityMutationOptions<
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

export function getPostAdminChatUsersSetenabledMutationKey() {
  return ['admin', '/admin/chat/users/setenabled', 'POST'] as const
}

export function getPostAdminChatUsersSetenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.chat.users.setenabled.post>[0]
      options?: Parameters<typeof client.admin.chat.users.setenabled.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminChatUsersSetenabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.chat.users.setenabled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminChatUsersSetenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.chat.users.setenabled.post>[0]
            options?: Parameters<typeof client.admin.chat.users.setenabled.post>[1]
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
    const mutationDefaults = getPostAdminChatUsersSetenabledMutationOptions<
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

export function getOptionsAdminChatUsersSetenabledMutationKey() {
  return ['admin', '/admin/chat/users/setenabled', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersSetenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.setenabled.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersSetenabledMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.setenabled.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersSetenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.setenabled.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersSetenabledMutationOptions<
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

export function getAdminChatUsersDisabledQueryKey() {
  return ['admin', '/admin/chat/users/disabled'] as const
}

export function getAdminChatUsersDisabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.chat.users.disabled.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminChatUsersDisabledQueryKey>
  >({
    queryKey: getAdminChatUsersDisabledQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.chat.users.disabled.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminChatUsersDisabled<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminChatUsersDisabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.chat.users.disabled.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminChatUsersDisabledQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminChatUsersDisabledMutationKey() {
  return ['admin', '/admin/chat/users/disabled', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersDisabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.disabled.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersDisabledMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.disabled.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersDisabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.disabled.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersDisabledMutationOptions<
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

export function getPostAdminChatUsersIpbansCreateMutationKey() {
  return ['admin', '/admin/chat/users/ipbans/create', 'POST'] as const
}

export function getPostAdminChatUsersIpbansCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.chat.users.ipbans.create.post>[0]
      options?: Parameters<typeof client.admin.chat.users.ipbans.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminChatUsersIpbansCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.chat.users.ipbans.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminChatUsersIpbansCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.chat.users.ipbans.create.post>[0]
            options?: Parameters<typeof client.admin.chat.users.ipbans.create.post>[1]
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
    const mutationDefaults = getPostAdminChatUsersIpbansCreateMutationOptions<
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

export function getOptionsAdminChatUsersIpbansCreateMutationKey() {
  return ['admin', '/admin/chat/users/ipbans/create', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersIpbansCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.ipbans.create.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersIpbansCreateMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.ipbans.create.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersIpbansCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.ipbans.create.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersIpbansCreateMutationOptions<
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

export function getPostAdminChatUsersIpbansRemoveMutationKey() {
  return ['admin', '/admin/chat/users/ipbans/remove', 'POST'] as const
}

export function getPostAdminChatUsersIpbansRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[0]
      options?: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminChatUsersIpbansRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.chat.users.ipbans.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminChatUsersIpbansRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[0]
            options?: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[1]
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
    const mutationDefaults = getPostAdminChatUsersIpbansRemoveMutationOptions<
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

export function getOptionsAdminChatUsersIpbansRemoveMutationKey() {
  return ['admin', '/admin/chat/users/ipbans/remove', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersIpbansRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.ipbans.remove.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersIpbansRemoveMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.ipbans.remove.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersIpbansRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.ipbans.remove.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersIpbansRemoveMutationOptions<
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

export function getAdminChatUsersIpbansQueryKey() {
  return ['admin', '/admin/chat/users/ipbans'] as const
}

export function getAdminChatUsersIpbansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.chat.users.ipbans.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminChatUsersIpbansQueryKey>
  >({
    queryKey: getAdminChatUsersIpbansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.chat.users.ipbans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminChatUsersIpbans<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminChatUsersIpbansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.chat.users.ipbans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminChatUsersIpbansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminChatUsersIpbansMutationKey() {
  return ['admin', '/admin/chat/users/ipbans', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersIpbansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.ipbans.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersIpbansMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.ipbans.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersIpbans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.ipbans.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersIpbansMutationOptions<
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

export function getPostAdminChatUsersSetmoderatorMutationKey() {
  return ['admin', '/admin/chat/users/setmoderator', 'POST'] as const
}

export function getPostAdminChatUsersSetmoderatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.chat.users.setmoderator.post>[0]
      options?: Parameters<typeof client.admin.chat.users.setmoderator.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminChatUsersSetmoderatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.chat.users.setmoderator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminChatUsersSetmoderator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.chat.users.setmoderator.post>[0]
            options?: Parameters<typeof client.admin.chat.users.setmoderator.post>[1]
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
    const mutationDefaults = getPostAdminChatUsersSetmoderatorMutationOptions<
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

export function getOptionsAdminChatUsersSetmoderatorMutationKey() {
  return ['admin', '/admin/chat/users/setmoderator', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersSetmoderatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.setmoderator.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersSetmoderatorMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.setmoderator.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersSetmoderator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.setmoderator.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersSetmoderatorMutationOptions<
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

export function getAdminChatUsersModeratorsQueryKey() {
  return ['admin', '/admin/chat/users/moderators'] as const
}

export function getAdminChatUsersModeratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.admin.chat.users.moderators.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminChatUsersModeratorsQueryKey>
  >({
    queryKey: getAdminChatUsersModeratorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.chat.users.moderators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminChatUsersModerators<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminChatUsersModeratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.chat.users.moderators.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminChatUsersModeratorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminChatUsersModeratorsMutationKey() {
  return ['admin', '/admin/chat/users/moderators', 'OPTIONS'] as const
}

export function getOptionsAdminChatUsersModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.chat.users.moderators.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminChatUsersModeratorsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.chat.users.moderators.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminChatUsersModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.chat.users.moderators.options>[0] },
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
    const mutationDefaults = getOptionsAdminChatUsersModeratorsMutationOptions<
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

export function getAdminUsersQueryKey(options?: Parameters<typeof client.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users', keyArgs] as const
}

export function getAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersQueryKey>
  >({
    queryKey: getAdminUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminUsersMutationKey() {
  return ['admin', '/admin/users', 'OPTIONS'] as const
}

export function getOptionsAdminUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.users.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminUsersMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.users.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.admin.users.options>[0] },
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
    const mutationDefaults = getOptionsAdminUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminUsersDeleteMutationKey() {
  return ['admin', '/admin/users/delete', 'POST'] as const
}

export function getPostAdminUsersDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.users.delete.post>[0]
      options?: Parameters<typeof client.admin.users.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminUsersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.users.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.users.delete.post>[0]
            options?: Parameters<typeof client.admin.users.delete.post>[1]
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
    const mutationDefaults = getPostAdminUsersDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminUsersDeleteMutationKey() {
  return ['admin', '/admin/users/delete', 'OPTIONS'] as const
}

export function getOptionsAdminUsersDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.delete.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.delete.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.users.delete.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminUsersDeleteMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.users.delete.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminUsersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.delete.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.users.delete.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.users.delete.options>[0] },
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
    const mutationDefaults = getOptionsAdminUsersDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminLogsQueryKey() {
  return ['admin', '/admin/logs'] as const
}

export function getAdminLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminLogsQueryKey>
  >({
    queryKey: getAdminLogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminLogs<
  TData = Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminLogsMutationKey() {
  return ['admin', '/admin/logs', 'OPTIONS'] as const
}

export function getOptionsAdminLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.logs.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.logs.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminLogsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.logs.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.logs.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.admin.logs.options>[0] },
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
    const mutationDefaults = getOptionsAdminLogsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminLogsWarningsQueryKey() {
  return ['admin', '/admin/logs/warnings'] as const
}

export function getAdminLogsWarningsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.logs.warnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.logs.warnings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminLogsWarningsQueryKey>
  >({
    queryKey: getAdminLogsWarningsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.logs.warnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminLogsWarnings<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.logs.warnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.logs.warnings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminLogsWarningsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.logs.warnings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminLogsWarningsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminLogsWarningsMutationKey() {
  return ['admin', '/admin/logs/warnings', 'OPTIONS'] as const
}

export function getOptionsAdminLogsWarningsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.logs.warnings.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.logs.warnings.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminLogsWarningsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.logs.warnings.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminLogsWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.logs.warnings.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.logs.warnings.options>[0] },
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
    const mutationDefaults = getOptionsAdminLogsWarningsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminFollowersQueryKey(
  options?: Parameters<typeof client.admin.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/followers', keyArgs] as const
}

export function getAdminFollowersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.followers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFollowersQueryKey>
  >({
    queryKey: getAdminFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFollowers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.followers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFollowersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminFollowersMutationKey() {
  return ['admin', '/admin/followers', 'OPTIONS'] as const
}

export function getOptionsAdminFollowersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.followers.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.followers.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFollowersMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.followers.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.followers.options>[0] },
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
    const mutationDefaults = getOptionsAdminFollowersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminFollowersPendingQueryKey() {
  return ['admin', '/admin/followers/pending'] as const
}

export function getAdminFollowersPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.pending.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.followers.pending.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFollowersPendingQueryKey>
  >({
    queryKey: getAdminFollowersPendingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.followers.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFollowersPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.pending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFollowersPendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.followers.pending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFollowersPendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminFollowersPendingMutationKey() {
  return ['admin', '/admin/followers/pending', 'OPTIONS'] as const
}

export function getOptionsAdminFollowersPendingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.pending.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.pending.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.followers.pending.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFollowersPendingMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.followers.pending.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFollowersPending<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.pending.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.pending.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.followers.pending.options>[0] },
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
    const mutationDefaults = getOptionsAdminFollowersPendingMutationOptions<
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

export function getAdminFollowersBlockedQueryKey() {
  return ['admin', '/admin/followers/blocked'] as const
}

export function getAdminFollowersBlockedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.blocked.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.followers.blocked.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFollowersBlockedQueryKey>
  >({
    queryKey: getAdminFollowersBlockedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.followers.blocked.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFollowersBlocked<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.blocked.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFollowersBlockedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.followers.blocked.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFollowersBlockedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminFollowersBlockedMutationKey() {
  return ['admin', '/admin/followers/blocked', 'OPTIONS'] as const
}

export function getOptionsAdminFollowersBlockedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.blocked.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.blocked.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.followers.blocked.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFollowersBlockedMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.followers.blocked.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFollowersBlocked<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.blocked.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.blocked.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.followers.blocked.options>[0] },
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
    const mutationDefaults = getOptionsAdminFollowersBlockedMutationOptions<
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

export function getAdminFollowersDirectoryQueryKey() {
  return ['admin', '/admin/followers/directory'] as const
}

export function getAdminFollowersDirectoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.directory.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.followers.directory.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFollowersDirectoryQueryKey>
  >({
    queryKey: getAdminFollowersDirectoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.followers.directory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFollowersDirectory<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.directory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFollowersDirectoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.followers.directory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFollowersDirectoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminFollowersDirectoryMutationKey() {
  return ['admin', '/admin/followers/directory', 'OPTIONS'] as const
}

export function getOptionsAdminFollowersDirectoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.directory.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.directory.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.followers.directory.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFollowersDirectoryMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.followers.directory.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFollowersDirectory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.directory.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.directory.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.followers.directory.options>[0] },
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
    const mutationDefaults = getOptionsAdminFollowersDirectoryMutationOptions<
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

export function getPostAdminFollowersApproveMutationKey() {
  return ['admin', '/admin/followers/approve', 'POST'] as const
}

export function getPostAdminFollowersApproveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.approve.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.approve.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.followers.approve.post>[0]
      options?: Parameters<typeof client.admin.followers.approve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFollowersApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.followers.approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminFollowersApprove<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.approve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.approve.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.followers.approve.post>[0]
            options?: Parameters<typeof client.admin.followers.approve.post>[1]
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
    const mutationDefaults = getPostAdminFollowersApproveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminFollowersApproveMutationKey() {
  return ['admin', '/admin/followers/approve', 'OPTIONS'] as const
}

export function getOptionsAdminFollowersApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.approve.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.approve.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.followers.approve.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFollowersApproveMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.followers.approve.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFollowersApprove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.approve.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.approve.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.followers.approve.options>[0] },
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
    const mutationDefaults = getOptionsAdminFollowersApproveMutationOptions<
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

export function getPostAdminFollowersRemoveMutationKey() {
  return ['admin', '/admin/followers/remove', 'POST'] as const
}

export function getPostAdminFollowersRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.followers.remove.post>[0]
      options?: Parameters<typeof client.admin.followers.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFollowersRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.followers.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminFollowersRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.followers.remove.post>[0]
            options?: Parameters<typeof client.admin.followers.remove.post>[1]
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
    const mutationDefaults = getPostAdminFollowersRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminFollowersRemoveMutationKey() {
  return ['admin', '/admin/followers/remove', 'OPTIONS'] as const
}

export function getOptionsAdminFollowersRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.remove.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.remove.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.followers.remove.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFollowersRemoveMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.followers.remove.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFollowersRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.remove.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.followers.remove.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.followers.remove.options>[0] },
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
    const mutationDefaults = getOptionsAdminFollowersRemoveMutationOptions<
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

export function getPostAdminEmojiUploadMutationKey() {
  return ['admin', '/admin/emoji/upload', 'POST'] as const
}

export function getPostAdminEmojiUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.emoji.upload.post>[0]
      options?: Parameters<typeof client.admin.emoji.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEmojiUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.emoji.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminEmojiUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.emoji.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.emoji.upload.post>[0]
            options?: Parameters<typeof client.admin.emoji.upload.post>[1]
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
    const mutationDefaults = getPostAdminEmojiUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminEmojiUploadMutationKey() {
  return ['admin', '/admin/emoji/upload', 'OPTIONS'] as const
}

export function getOptionsAdminEmojiUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.upload.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.upload.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.emoji.upload.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminEmojiUploadMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.emoji.upload.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminEmojiUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.upload.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.emoji.upload.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.emoji.upload.options>[0] },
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
    const mutationDefaults = getOptionsAdminEmojiUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminEmojiDeleteMutationKey() {
  return ['admin', '/admin/emoji/delete', 'POST'] as const
}

export function getPostAdminEmojiDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.emoji.delete.post>[0]
      options?: Parameters<typeof client.admin.emoji.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEmojiDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.emoji.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminEmojiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.emoji.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.emoji.delete.post>[0]
            options?: Parameters<typeof client.admin.emoji.delete.post>[1]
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
    const mutationDefaults = getPostAdminEmojiDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminEmojiDeleteMutationKey() {
  return ['admin', '/admin/emoji/delete', 'OPTIONS'] as const
}

export function getOptionsAdminEmojiDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.delete.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.delete.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.emoji.delete.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminEmojiDeleteMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.emoji.delete.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminEmojiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.delete.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.emoji.delete.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.emoji.delete.options>[0] },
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
    const mutationDefaults = getOptionsAdminEmojiDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigAdminpassMutationKey() {
  return ['admin', '/admin/config/adminpass', 'POST'] as const
}

export function getPostAdminConfigAdminpassMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.adminpass.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.adminpass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.adminpass.post>[0]
      options?: Parameters<typeof client.admin.config.adminpass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigAdminpassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.adminpass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigAdminpass<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.adminpass.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.adminpass.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.adminpass.post>[0]
            options?: Parameters<typeof client.admin.config.adminpass.post>[1]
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
    const mutationDefaults = getPostAdminConfigAdminpassMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigAdminpassMutationKey() {
  return ['admin', '/admin/config/adminpass', 'OPTIONS'] as const
}

export function getOptionsAdminConfigAdminpassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.adminpass.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.adminpass.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.adminpass.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigAdminpassMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.adminpass.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigAdminpass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.adminpass.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.adminpass.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.adminpass.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigAdminpassMutationOptions<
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

export function getPostAdminConfigStreamkeysMutationKey() {
  return ['admin', '/admin/config/streamkeys', 'POST'] as const
}

export function getPostAdminConfigStreamkeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.streamkeys.post>[0]
      options?: Parameters<typeof client.admin.config.streamkeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigStreamkeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.streamkeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigStreamkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.streamkeys.post>[0]
            options?: Parameters<typeof client.admin.config.streamkeys.post>[1]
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
    const mutationDefaults = getPostAdminConfigStreamkeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigStreamkeysMutationKey() {
  return ['admin', '/admin/config/streamkeys', 'OPTIONS'] as const
}

export function getOptionsAdminConfigStreamkeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.streamkeys.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigStreamkeysMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.streamkeys.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigStreamkeys<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.streamkeys.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigStreamkeysMutationOptions<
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

export function getPostAdminConfigPagecontentMutationKey() {
  return ['admin', '/admin/config/pagecontent', 'POST'] as const
}

export function getPostAdminConfigPagecontentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.pagecontent.post>[0]
      options?: Parameters<typeof client.admin.config.pagecontent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigPagecontentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.pagecontent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigPagecontent<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.pagecontent.post>[0]
            options?: Parameters<typeof client.admin.config.pagecontent.post>[1]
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
    const mutationDefaults = getPostAdminConfigPagecontentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigPagecontentMutationKey() {
  return ['admin', '/admin/config/pagecontent', 'OPTIONS'] as const
}

export function getOptionsAdminConfigPagecontentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.pagecontent.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigPagecontentMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.pagecontent.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigPagecontent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.pagecontent.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigPagecontentMutationOptions<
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

export function getPostAdminConfigStreamtitleMutationKey() {
  return ['admin', '/admin/config/streamtitle', 'POST'] as const
}

export function getPostAdminConfigStreamtitleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.streamtitle.post>[0]
      options?: Parameters<typeof client.admin.config.streamtitle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigStreamtitleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.streamtitle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigStreamtitle<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.streamtitle.post>[0]
            options?: Parameters<typeof client.admin.config.streamtitle.post>[1]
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
    const mutationDefaults = getPostAdminConfigStreamtitleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigStreamtitleMutationKey() {
  return ['admin', '/admin/config/streamtitle', 'OPTIONS'] as const
}

export function getOptionsAdminConfigStreamtitleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.streamtitle.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigStreamtitleMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.streamtitle.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigStreamtitle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.streamtitle.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigStreamtitleMutationOptions<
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

export function getPostAdminConfigNameMutationKey() {
  return ['admin', '/admin/config/name', 'POST'] as const
}

export function getPostAdminConfigNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.name.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.name.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.name.post>[0]
      options?: Parameters<typeof client.admin.config.name.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.name.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigName<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.name.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.name.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.name.post>[0]
            options?: Parameters<typeof client.admin.config.name.post>[1]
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
    const mutationDefaults = getPostAdminConfigNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigNameMutationKey() {
  return ['admin', '/admin/config/name', 'OPTIONS'] as const
}

export function getOptionsAdminConfigNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.name.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.name.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.name.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigNameMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.name.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigName<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.name.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.name.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.name.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigServersummaryMutationKey() {
  return ['admin', '/admin/config/serversummary', 'POST'] as const
}

export function getPostAdminConfigServersummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serversummary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serversummary.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.serversummary.post>[0]
      options?: Parameters<typeof client.admin.config.serversummary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigServersummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.serversummary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigServersummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serversummary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.serversummary.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.serversummary.post>[0]
            options?: Parameters<typeof client.admin.config.serversummary.post>[1]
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
    const mutationDefaults = getPostAdminConfigServersummaryMutationOptions<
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

export function getOptionsAdminConfigServersummaryMutationKey() {
  return ['admin', '/admin/config/serversummary', 'OPTIONS'] as const
}

export function getOptionsAdminConfigServersummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serversummary.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serversummary.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.serversummary.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigServersummaryMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.serversummary.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigServersummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serversummary.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.serversummary.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.serversummary.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigServersummaryMutationOptions<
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

export function getPostAdminConfigOfflinemessageMutationKey() {
  return ['admin', '/admin/config/offlinemessage', 'POST'] as const
}

export function getPostAdminConfigOfflinemessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.offlinemessage.post>[0]
      options?: Parameters<typeof client.admin.config.offlinemessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigOfflinemessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.offlinemessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigOfflinemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.offlinemessage.post>[0]
            options?: Parameters<typeof client.admin.config.offlinemessage.post>[1]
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
    const mutationDefaults = getPostAdminConfigOfflinemessageMutationOptions<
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

export function getOptionsAdminConfigOfflinemessageMutationKey() {
  return ['admin', '/admin/config/offlinemessage', 'OPTIONS'] as const
}

export function getOptionsAdminConfigOfflinemessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.offlinemessage.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigOfflinemessageMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.offlinemessage.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigOfflinemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.offlinemessage.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigOfflinemessageMutationOptions<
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

export function getPostAdminConfigWelcomemessageMutationKey() {
  return ['admin', '/admin/config/welcomemessage', 'POST'] as const
}

export function getPostAdminConfigWelcomemessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.welcomemessage.post>[0]
      options?: Parameters<typeof client.admin.config.welcomemessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigWelcomemessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.welcomemessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigWelcomemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.welcomemessage.post>[0]
            options?: Parameters<typeof client.admin.config.welcomemessage.post>[1]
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
    const mutationDefaults = getPostAdminConfigWelcomemessageMutationOptions<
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

export function getOptionsAdminConfigWelcomemessageMutationKey() {
  return ['admin', '/admin/config/welcomemessage', 'OPTIONS'] as const
}

export function getOptionsAdminConfigWelcomemessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.welcomemessage.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigWelcomemessageMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.welcomemessage.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigWelcomemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.welcomemessage.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigWelcomemessageMutationOptions<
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

export function getPostAdminConfigChatDisableMutationKey() {
  return ['admin', '/admin/config/chat/disable', 'POST'] as const
}

export function getPostAdminConfigChatDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.disable.post>[0]
      options?: Parameters<typeof client.admin.config.chat.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.disable.post>[0]
            options?: Parameters<typeof client.admin.config.chat.disable.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatDisableMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigChatDisableMutationKey() {
  return ['admin', '/admin/config/chat/disable', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.disable.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatDisableMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.disable.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.chat.disable.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigChatDisableMutationOptions<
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

export function getPostAdminConfigChatJoinmessagesenabledMutationKey() {
  return ['admin', '/admin/config/chat/joinmessagesenabled', 'POST'] as const
}

export function getPostAdminConfigChatJoinmessagesenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[0]
      options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatJoinmessagesenabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.joinmessagesenabled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatJoinmessagesenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[0]
            options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatJoinmessagesenabledMutationOptions<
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

export function getOptionsAdminConfigChatJoinmessagesenabledMutationKey() {
  return ['admin', '/admin/config/chat/joinmessagesenabled', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatJoinmessagesenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatJoinmessagesenabledMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.joinmessagesenabled.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatJoinmessagesenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigChatJoinmessagesenabledMutationOptions<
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

export function getPostAdminConfigChatEstablishedusermodeMutationKey() {
  return ['admin', '/admin/config/chat/establishedusermode', 'POST'] as const
}

export function getPostAdminConfigChatEstablishedusermodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.establishedusermode.post>[0]
      options?: Parameters<typeof client.admin.config.chat.establishedusermode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatEstablishedusermodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.establishedusermode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatEstablishedusermode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.establishedusermode.post>[0]
            options?: Parameters<typeof client.admin.config.chat.establishedusermode.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatEstablishedusermodeMutationOptions<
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

export function getOptionsAdminConfigChatEstablishedusermodeMutationKey() {
  return ['admin', '/admin/config/chat/establishedusermode', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatEstablishedusermodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.establishedusermode.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatEstablishedusermodeMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.establishedusermode.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatEstablishedusermode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.chat.establishedusermode.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigChatEstablishedusermodeMutationOptions<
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

export function getPostAdminConfigChatForbiddenusernamesMutationKey() {
  return ['admin', '/admin/config/chat/forbiddenusernames', 'POST'] as const
}

export function getPostAdminConfigChatForbiddenusernamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[0]
      options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatForbiddenusernamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.forbiddenusernames.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatForbiddenusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[0]
            options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatForbiddenusernamesMutationOptions<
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

export function getOptionsAdminConfigChatForbiddenusernamesMutationKey() {
  return ['admin', '/admin/config/chat/forbiddenusernames', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatForbiddenusernamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatForbiddenusernamesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.forbiddenusernames.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatForbiddenusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigChatForbiddenusernamesMutationOptions<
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

export function getPostAdminConfigChatSuggestedusernamesMutationKey() {
  return ['admin', '/admin/config/chat/suggestedusernames', 'POST'] as const
}

export function getPostAdminConfigChatSuggestedusernamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[0]
      options?: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatSuggestedusernamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.suggestedusernames.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatSuggestedusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[0]
            options?: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatSuggestedusernamesMutationOptions<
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

export function getOptionsAdminConfigChatSuggestedusernamesMutationKey() {
  return ['admin', '/admin/config/chat/suggestedusernames', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatSuggestedusernamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.suggestedusernames.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatSuggestedusernamesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.suggestedusernames.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatSuggestedusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.chat.suggestedusernames.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigChatSuggestedusernamesMutationOptions<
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

export function getPostAdminConfigChatSpamprotectionenabledMutationKey() {
  return ['admin', '/admin/config/chat/spamprotectionenabled', 'POST'] as const
}

export function getPostAdminConfigChatSpamprotectionenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[0]
      options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatSpamprotectionenabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.spamprotectionenabled.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatSpamprotectionenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[0]
            options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatSpamprotectionenabledMutationOptions<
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

export function getOptionsAdminConfigChatSpamprotectionenabledMutationKey() {
  return ['admin', '/admin/config/chat/spamprotectionenabled', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatSpamprotectionenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatSpamprotectionenabledMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.spamprotectionenabled.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatSpamprotectionenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.options>[0]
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
    const mutationDefaults = getOptionsAdminConfigChatSpamprotectionenabledMutationOptions<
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

export function getPostAdminConfigChatSlurfilterenabledMutationKey() {
  return ['admin', '/admin/config/chat/slurfilterenabled', 'POST'] as const
}

export function getPostAdminConfigChatSlurfilterenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[0]
      options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatSlurfilterenabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.slurfilterenabled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatSlurfilterenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[0]
            options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatSlurfilterenabledMutationOptions<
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

export function getOptionsAdminConfigChatSlurfilterenabledMutationKey() {
  return ['admin', '/admin/config/chat/slurfilterenabled', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatSlurfilterenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatSlurfilterenabledMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.slurfilterenabled.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatSlurfilterenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigChatSlurfilterenabledMutationOptions<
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

export function getPostAdminConfigChatRequireauthenticationMutationKey() {
  return ['admin', '/admin/config/chat/requireauthentication', 'POST'] as const
}

export function getPostAdminConfigChatRequireauthenticationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.chat.requireauthentication.post>[0]
      options?: Parameters<typeof client.admin.config.chat.requireauthentication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigChatRequireauthenticationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.chat.requireauthentication.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigChatRequireauthentication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.chat.requireauthentication.post>[0]
            options?: Parameters<typeof client.admin.config.chat.requireauthentication.post>[1]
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
    const mutationDefaults = getPostAdminConfigChatRequireauthenticationMutationOptions<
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

export function getOptionsAdminConfigChatRequireauthenticationMutationKey() {
  return ['admin', '/admin/config/chat/requireauthentication', 'OPTIONS'] as const
}

export function getOptionsAdminConfigChatRequireauthenticationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.chat.requireauthentication.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigChatRequireauthenticationMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.chat.requireauthentication.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigChatRequireauthentication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<typeof client.admin.config.chat.requireauthentication.options>[0]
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
    const mutationDefaults = getOptionsAdminConfigChatRequireauthenticationMutationOptions<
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

export function getPostAdminConfigVideoCodecMutationKey() {
  return ['admin', '/admin/config/video/codec', 'POST'] as const
}

export function getPostAdminConfigVideoCodecMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.video.codec.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.codec.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.video.codec.post>[0]
      options?: Parameters<typeof client.admin.config.video.codec.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigVideoCodecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.video.codec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigVideoCodec<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.video.codec.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.video.codec.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.video.codec.post>[0]
            options?: Parameters<typeof client.admin.config.video.codec.post>[1]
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
    const mutationDefaults = getPostAdminConfigVideoCodecMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigVideoCodecMutationKey() {
  return ['admin', '/admin/config/video/codec', 'OPTIONS'] as const
}

export function getOptionsAdminConfigVideoCodecMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.codec.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.codec.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.video.codec.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigVideoCodecMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.video.codec.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigVideoCodec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.codec.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.video.codec.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.video.codec.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigVideoCodecMutationOptions<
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

export function getPostAdminConfigVideoStreamlatencylevelMutationKey() {
  return ['admin', '/admin/config/video/streamlatencylevel', 'POST'] as const
}

export function getPostAdminConfigVideoStreamlatencylevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[0]
      options?: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigVideoStreamlatencylevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.video.streamlatencylevel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigVideoStreamlatencylevel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[0]
            options?: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[1]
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
    const mutationDefaults = getPostAdminConfigVideoStreamlatencylevelMutationOptions<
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

export function getOptionsAdminConfigVideoStreamlatencylevelMutationKey() {
  return ['admin', '/admin/config/video/streamlatencylevel', 'OPTIONS'] as const
}

export function getOptionsAdminConfigVideoStreamlatencylevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.video.streamlatencylevel.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigVideoStreamlatencylevelMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.video.streamlatencylevel.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigVideoStreamlatencylevel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.video.streamlatencylevel.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigVideoStreamlatencylevelMutationOptions<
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

export function getPostAdminConfigVideoStreamoutputvariantsMutationKey() {
  return ['admin', '/admin/config/video/streamoutputvariants', 'POST'] as const
}

export function getPostAdminConfigVideoStreamoutputvariantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[0]
      options?: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigVideoStreamoutputvariantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.video.streamoutputvariants.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigVideoStreamoutputvariants<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[0]
            options?: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[1]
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
    const mutationDefaults = getPostAdminConfigVideoStreamoutputvariantsMutationOptions<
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

export function getOptionsAdminConfigVideoStreamoutputvariantsMutationKey() {
  return ['admin', '/admin/config/video/streamoutputvariants', 'OPTIONS'] as const
}

export function getOptionsAdminConfigVideoStreamoutputvariantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.video.streamoutputvariants.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigVideoStreamoutputvariantsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.video.streamoutputvariants.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigVideoStreamoutputvariants<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<typeof client.admin.config.video.streamoutputvariants.options>[0]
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
    const mutationDefaults = getOptionsAdminConfigVideoStreamoutputvariantsMutationOptions<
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

export function getPostAdminConfigAppearanceMutationKey() {
  return ['admin', '/admin/config/appearance', 'POST'] as const
}

export function getPostAdminConfigAppearanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.appearance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.appearance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.appearance.post>[0]
      options?: Parameters<typeof client.admin.config.appearance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigAppearanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.appearance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigAppearance<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.appearance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.appearance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.appearance.post>[0]
            options?: Parameters<typeof client.admin.config.appearance.post>[1]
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
    const mutationDefaults = getPostAdminConfigAppearanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigAppearanceMutationKey() {
  return ['admin', '/admin/config/appearance', 'OPTIONS'] as const
}

export function getOptionsAdminConfigAppearanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.appearance.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.appearance.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.appearance.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigAppearanceMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.appearance.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigAppearance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.appearance.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.appearance.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.appearance.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigAppearanceMutationOptions<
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

export function getPostAdminConfigLogoMutationKey() {
  return ['admin', '/admin/config/logo', 'POST'] as const
}

export function getPostAdminConfigLogoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.logo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.logo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.logo.post>[0]
      options?: Parameters<typeof client.admin.config.logo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigLogo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.logo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.logo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.logo.post>[0]
            options?: Parameters<typeof client.admin.config.logo.post>[1]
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
    const mutationDefaults = getPostAdminConfigLogoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigLogoMutationKey() {
  return ['admin', '/admin/config/logo', 'OPTIONS'] as const
}

export function getOptionsAdminConfigLogoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.logo.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.logo.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.logo.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigLogoMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.logo.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigLogo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.logo.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.logo.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.logo.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigLogoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigFaviconMutationKey() {
  return ['admin', '/admin/config/favicon', 'POST'] as const
}

export function getPostAdminConfigFaviconMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.favicon.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.favicon.post>[0]
      options?: Parameters<typeof client.admin.config.favicon.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFaviconMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.favicon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.favicon.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.favicon.post>[0]
            options?: Parameters<typeof client.admin.config.favicon.post>[1]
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
    const mutationDefaults = getPostAdminConfigFaviconMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminConfigFaviconMutationKey() {
  return ['admin', '/admin/config/favicon', 'DELETE'] as const
}

export function getDeleteAdminConfigFaviconMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.favicon.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.config.favicon.delete>[0]
      options?: Parameters<typeof client.admin.config.favicon.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminConfigFaviconMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.favicon.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminConfigFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.favicon.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.config.favicon.delete>[0]
            options?: Parameters<typeof client.admin.config.favicon.delete>[1]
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
    const mutationDefaults = getDeleteAdminConfigFaviconMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigFaviconMutationKey() {
  return ['admin', '/admin/config/favicon', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFaviconMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.favicon.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.favicon.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFaviconMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.favicon.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.favicon.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.favicon.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFaviconMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigTagsMutationKey() {
  return ['admin', '/admin/config/tags', 'POST'] as const
}

export function getPostAdminConfigTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.tags.post>[0]
      options?: Parameters<typeof client.admin.config.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigTags<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.tags.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.tags.post>[0]
            options?: Parameters<typeof client.admin.config.tags.post>[1]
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
    const mutationDefaults = getPostAdminConfigTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigTagsMutationKey() {
  return ['admin', '/admin/config/tags', 'OPTIONS'] as const
}

export function getOptionsAdminConfigTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.tags.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.tags.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.tags.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigTagsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.tags.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigTags<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.tags.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.tags.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.tags.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigFfmpegpathMutationKey() {
  return ['admin', '/admin/config/ffmpegpath', 'POST'] as const
}

export function getPostAdminConfigFfmpegpathMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.ffmpegpath.post>[0]
      options?: Parameters<typeof client.admin.config.ffmpegpath.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFfmpegpathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.ffmpegpath.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFfmpegpath<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.ffmpegpath.post>[0]
            options?: Parameters<typeof client.admin.config.ffmpegpath.post>[1]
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
    const mutationDefaults = getPostAdminConfigFfmpegpathMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigFfmpegpathMutationKey() {
  return ['admin', '/admin/config/ffmpegpath', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFfmpegpathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.ffmpegpath.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFfmpegpathMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.ffmpegpath.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFfmpegpath<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.ffmpegpath.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFfmpegpathMutationOptions<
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

export function getPostAdminConfigWebserverportMutationKey() {
  return ['admin', '/admin/config/webserverport', 'POST'] as const
}

export function getPostAdminConfigWebserverportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverport.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverport.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.webserverport.post>[0]
      options?: Parameters<typeof client.admin.config.webserverport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigWebserverportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.webserverport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigWebserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverport.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.webserverport.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.webserverport.post>[0]
            options?: Parameters<typeof client.admin.config.webserverport.post>[1]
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
    const mutationDefaults = getPostAdminConfigWebserverportMutationOptions<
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

export function getOptionsAdminConfigWebserverportMutationKey() {
  return ['admin', '/admin/config/webserverport', 'OPTIONS'] as const
}

export function getOptionsAdminConfigWebserverportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverport.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverport.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.webserverport.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigWebserverportMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.webserverport.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigWebserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverport.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.webserverport.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.webserverport.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigWebserverportMutationOptions<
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

export function getPostAdminConfigWebserveripMutationKey() {
  return ['admin', '/admin/config/webserverip', 'POST'] as const
}

export function getPostAdminConfigWebserveripMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.webserverip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverip.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.webserverip.post>[0]
      options?: Parameters<typeof client.admin.config.webserverip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigWebserveripMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.webserverip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigWebserverip<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.webserverip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.webserverip.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.webserverip.post>[0]
            options?: Parameters<typeof client.admin.config.webserverip.post>[1]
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
    const mutationDefaults = getPostAdminConfigWebserveripMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigWebserveripMutationKey() {
  return ['admin', '/admin/config/webserverip', 'OPTIONS'] as const
}

export function getOptionsAdminConfigWebserveripMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverip.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverip.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.webserverip.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigWebserveripMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.webserverip.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigWebserverip<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverip.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.webserverip.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.webserverip.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigWebserveripMutationOptions<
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

export function getPostAdminConfigRtmpserverportMutationKey() {
  return ['admin', '/admin/config/rtmpserverport', 'POST'] as const
}

export function getPostAdminConfigRtmpserverportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.rtmpserverport.post>[0]
      options?: Parameters<typeof client.admin.config.rtmpserverport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigRtmpserverportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.rtmpserverport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigRtmpserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.rtmpserverport.post>[0]
            options?: Parameters<typeof client.admin.config.rtmpserverport.post>[1]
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
    const mutationDefaults = getPostAdminConfigRtmpserverportMutationOptions<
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

export function getOptionsAdminConfigRtmpserverportMutationKey() {
  return ['admin', '/admin/config/rtmpserverport', 'OPTIONS'] as const
}

export function getOptionsAdminConfigRtmpserverportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.rtmpserverport.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigRtmpserverportMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.rtmpserverport.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigRtmpserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.rtmpserverport.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigRtmpserverportMutationOptions<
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

export function getPostAdminConfigRtmpserverbindaddressMutationKey() {
  return ['admin', '/admin/config/rtmpserverbindaddress', 'POST'] as const
}

export function getPostAdminConfigRtmpserverbindaddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[0]
      options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigRtmpserverbindaddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.rtmpserverbindaddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigRtmpserverbindaddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[0]
            options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[1]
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
    const mutationDefaults = getPostAdminConfigRtmpserverbindaddressMutationOptions<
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

export function getOptionsAdminConfigRtmpserverbindaddressMutationKey() {
  return ['admin', '/admin/config/rtmpserverbindaddress', 'OPTIONS'] as const
}

export function getOptionsAdminConfigRtmpserverbindaddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigRtmpserverbindaddressMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.rtmpserverbindaddress.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigRtmpserverbindaddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigRtmpserverbindaddressMutationOptions<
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

export function getPostAdminConfigSockethostoverrideMutationKey() {
  return ['admin', '/admin/config/sockethostoverride', 'POST'] as const
}

export function getPostAdminConfigSockethostoverrideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.sockethostoverride.post>[0]
      options?: Parameters<typeof client.admin.config.sockethostoverride.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigSockethostoverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.sockethostoverride.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigSockethostoverride<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.sockethostoverride.post>[0]
            options?: Parameters<typeof client.admin.config.sockethostoverride.post>[1]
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
    const mutationDefaults = getPostAdminConfigSockethostoverrideMutationOptions<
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

export function getOptionsAdminConfigSockethostoverrideMutationKey() {
  return ['admin', '/admin/config/sockethostoverride', 'OPTIONS'] as const
}

export function getOptionsAdminConfigSockethostoverrideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.sockethostoverride.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigSockethostoverrideMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.sockethostoverride.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigSockethostoverride<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.sockethostoverride.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigSockethostoverrideMutationOptions<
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

export function getPostAdminConfigVideoservingendpointMutationKey() {
  return ['admin', '/admin/config/videoservingendpoint', 'POST'] as const
}

export function getPostAdminConfigVideoservingendpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.videoservingendpoint.post>[0]
      options?: Parameters<typeof client.admin.config.videoservingendpoint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigVideoservingendpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.videoservingendpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigVideoservingendpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.videoservingendpoint.post>[0]
            options?: Parameters<typeof client.admin.config.videoservingendpoint.post>[1]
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
    const mutationDefaults = getPostAdminConfigVideoservingendpointMutationOptions<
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

export function getOptionsAdminConfigVideoservingendpointMutationKey() {
  return ['admin', '/admin/config/videoservingendpoint', 'OPTIONS'] as const
}

export function getOptionsAdminConfigVideoservingendpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.videoservingendpoint.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigVideoservingendpointMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.videoservingendpoint.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigVideoservingendpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.videoservingendpoint.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigVideoservingendpointMutationOptions<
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

export function getPostAdminConfigNsfwMutationKey() {
  return ['admin', '/admin/config/nsfw', 'POST'] as const
}

export function getPostAdminConfigNsfwMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.nsfw.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.nsfw.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.nsfw.post>[0]
      options?: Parameters<typeof client.admin.config.nsfw.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigNsfwMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.nsfw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigNsfw<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.nsfw.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.nsfw.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.nsfw.post>[0]
            options?: Parameters<typeof client.admin.config.nsfw.post>[1]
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
    const mutationDefaults = getPostAdminConfigNsfwMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigNsfwMutationKey() {
  return ['admin', '/admin/config/nsfw', 'OPTIONS'] as const
}

export function getOptionsAdminConfigNsfwMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.nsfw.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.nsfw.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.nsfw.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigNsfwMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.nsfw.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigNsfw<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.nsfw.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.nsfw.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.nsfw.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigNsfwMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigAutoplayMutationKey() {
  return ['admin', '/admin/config/autoplay', 'POST'] as const
}

export function getPostAdminConfigAutoplayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.autoplay.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.autoplay.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.autoplay.post>[0]
      options?: Parameters<typeof client.admin.config.autoplay.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigAutoplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.autoplay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigAutoplay<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.autoplay.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.autoplay.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.autoplay.post>[0]
            options?: Parameters<typeof client.admin.config.autoplay.post>[1]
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
    const mutationDefaults = getPostAdminConfigAutoplayMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigAutoplayMutationKey() {
  return ['admin', '/admin/config/autoplay', 'OPTIONS'] as const
}

export function getOptionsAdminConfigAutoplayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.autoplay.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.autoplay.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.autoplay.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigAutoplayMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.autoplay.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigAutoplay<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.autoplay.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.autoplay.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.autoplay.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigAutoplayMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigDirectoryenabledMutationKey() {
  return ['admin', '/admin/config/directoryenabled', 'POST'] as const
}

export function getPostAdminConfigDirectoryenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.directoryenabled.post>[0]
      options?: Parameters<typeof client.admin.config.directoryenabled.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigDirectoryenabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.directoryenabled.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigDirectoryenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.directoryenabled.post>[0]
            options?: Parameters<typeof client.admin.config.directoryenabled.post>[1]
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
    const mutationDefaults = getPostAdminConfigDirectoryenabledMutationOptions<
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

export function getOptionsAdminConfigDirectoryenabledMutationKey() {
  return ['admin', '/admin/config/directoryenabled', 'OPTIONS'] as const
}

export function getOptionsAdminConfigDirectoryenabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.directoryenabled.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigDirectoryenabledMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.directoryenabled.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigDirectoryenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.directoryenabled.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigDirectoryenabledMutationOptions<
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

export function getPostAdminConfigSocialhandlesMutationKey() {
  return ['admin', '/admin/config/socialhandles', 'POST'] as const
}

export function getPostAdminConfigSocialhandlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.socialhandles.post>[0]
      options?: Parameters<typeof client.admin.config.socialhandles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigSocialhandlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.socialhandles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigSocialhandles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.socialhandles.post>[0]
            options?: Parameters<typeof client.admin.config.socialhandles.post>[1]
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
    const mutationDefaults = getPostAdminConfigSocialhandlesMutationOptions<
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

export function getOptionsAdminConfigSocialhandlesMutationKey() {
  return ['admin', '/admin/config/socialhandles', 'OPTIONS'] as const
}

export function getOptionsAdminConfigSocialhandlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.socialhandles.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigSocialhandlesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.socialhandles.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigSocialhandles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.socialhandles.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigSocialhandlesMutationOptions<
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

export function getPostAdminConfigS3MutationKey() {
  return ['admin', '/admin/config/s3', 'POST'] as const
}

export function getPostAdminConfigS3MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.s3.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.s3.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.s3.post>[0]
      options?: Parameters<typeof client.admin.config.s3.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.s3.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigS3<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.s3.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.config.s3.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.s3.post>[0]
            options?: Parameters<typeof client.admin.config.s3.post>[1]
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
    const mutationDefaults = getPostAdminConfigS3MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigS3MutationKey() {
  return ['admin', '/admin/config/s3', 'OPTIONS'] as const
}

export function getOptionsAdminConfigS3MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.s3.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.s3.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.s3.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigS3MutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.s3.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigS3<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.s3.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.s3.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.s3.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigS3MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminConfigServerurlMutationKey() {
  return ['admin', '/admin/config/serverurl', 'POST'] as const
}

export function getPostAdminConfigServerurlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.serverurl.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serverurl.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.serverurl.post>[0]
      options?: Parameters<typeof client.admin.config.serverurl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigServerurlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.serverurl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigServerurl<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.serverurl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.serverurl.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.serverurl.post>[0]
            options?: Parameters<typeof client.admin.config.serverurl.post>[1]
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
    const mutationDefaults = getPostAdminConfigServerurlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminConfigServerurlMutationKey() {
  return ['admin', '/admin/config/serverurl', 'OPTIONS'] as const
}

export function getOptionsAdminConfigServerurlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serverurl.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serverurl.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.serverurl.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigServerurlMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.serverurl.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigServerurl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serverurl.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.serverurl.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.serverurl.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigServerurlMutationOptions<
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

export function getPostAdminConfigExternalactionsMutationKey() {
  return ['admin', '/admin/config/externalactions', 'POST'] as const
}

export function getPostAdminConfigExternalactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.externalactions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.externalactions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.externalactions.post>[0]
      options?: Parameters<typeof client.admin.config.externalactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigExternalactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.externalactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigExternalactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.externalactions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.externalactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.externalactions.post>[0]
            options?: Parameters<typeof client.admin.config.externalactions.post>[1]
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
    const mutationDefaults = getPostAdminConfigExternalactionsMutationOptions<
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

export function getOptionsAdminConfigExternalactionsMutationKey() {
  return ['admin', '/admin/config/externalactions', 'OPTIONS'] as const
}

export function getOptionsAdminConfigExternalactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.externalactions.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.externalactions.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.externalactions.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigExternalactionsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.externalactions.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigExternalactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.externalactions.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.externalactions.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.externalactions.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigExternalactionsMutationOptions<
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

export function getPostAdminConfigCustomstylesMutationKey() {
  return ['admin', '/admin/config/customstyles', 'POST'] as const
}

export function getPostAdminConfigCustomstylesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customstyles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customstyles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.customstyles.post>[0]
      options?: Parameters<typeof client.admin.config.customstyles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigCustomstylesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.customstyles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigCustomstyles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customstyles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.customstyles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.customstyles.post>[0]
            options?: Parameters<typeof client.admin.config.customstyles.post>[1]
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
    const mutationDefaults = getPostAdminConfigCustomstylesMutationOptions<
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

export function getOptionsAdminConfigCustomstylesMutationKey() {
  return ['admin', '/admin/config/customstyles', 'OPTIONS'] as const
}

export function getOptionsAdminConfigCustomstylesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customstyles.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customstyles.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.customstyles.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigCustomstylesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.customstyles.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigCustomstyles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customstyles.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.customstyles.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.customstyles.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigCustomstylesMutationOptions<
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

export function getPostAdminConfigCustomjavascriptMutationKey() {
  return ['admin', '/admin/config/customjavascript', 'POST'] as const
}

export function getPostAdminConfigCustomjavascriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.customjavascript.post>[0]
      options?: Parameters<typeof client.admin.config.customjavascript.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigCustomjavascriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.customjavascript.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigCustomjavascript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.customjavascript.post>[0]
            options?: Parameters<typeof client.admin.config.customjavascript.post>[1]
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
    const mutationDefaults = getPostAdminConfigCustomjavascriptMutationOptions<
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

export function getOptionsAdminConfigCustomjavascriptMutationKey() {
  return ['admin', '/admin/config/customjavascript', 'OPTIONS'] as const
}

export function getOptionsAdminConfigCustomjavascriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.customjavascript.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigCustomjavascriptMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.customjavascript.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigCustomjavascript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.customjavascript.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigCustomjavascriptMutationOptions<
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

export function getPostAdminConfigHideviewercountMutationKey() {
  return ['admin', '/admin/config/hideviewercount', 'POST'] as const
}

export function getPostAdminConfigHideviewercountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.hideviewercount.post>[0]
      options?: Parameters<typeof client.admin.config.hideviewercount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigHideviewercountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.hideviewercount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigHideviewercount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.hideviewercount.post>[0]
            options?: Parameters<typeof client.admin.config.hideviewercount.post>[1]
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
    const mutationDefaults = getPostAdminConfigHideviewercountMutationOptions<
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

export function getOptionsAdminConfigHideviewercountMutationKey() {
  return ['admin', '/admin/config/hideviewercount', 'OPTIONS'] as const
}

export function getOptionsAdminConfigHideviewercountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.hideviewercount.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigHideviewercountMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.hideviewercount.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigHideviewercount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.hideviewercount.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigHideviewercountMutationOptions<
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

export function getPostAdminConfigDisablesearchindexingMutationKey() {
  return ['admin', '/admin/config/disablesearchindexing', 'POST'] as const
}

export function getPostAdminConfigDisablesearchindexingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.disablesearchindexing.post>[0]
      options?: Parameters<typeof client.admin.config.disablesearchindexing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigDisablesearchindexingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.disablesearchindexing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigDisablesearchindexing<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.disablesearchindexing.post>[0]
            options?: Parameters<typeof client.admin.config.disablesearchindexing.post>[1]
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
    const mutationDefaults = getPostAdminConfigDisablesearchindexingMutationOptions<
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

export function getOptionsAdminConfigDisablesearchindexingMutationKey() {
  return ['admin', '/admin/config/disablesearchindexing', 'OPTIONS'] as const
}

export function getOptionsAdminConfigDisablesearchindexingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.disablesearchindexing.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigDisablesearchindexingMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.disablesearchindexing.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigDisablesearchindexing<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.disablesearchindexing.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigDisablesearchindexingMutationOptions<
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

export function getPostAdminConfigFederationEnableMutationKey() {
  return ['admin', '/admin/config/federation/enable', 'POST'] as const
}

export function getPostAdminConfigFederationEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.enable.post>[0]
      options?: Parameters<typeof client.admin.config.federation.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.enable.post>[0]
            options?: Parameters<typeof client.admin.config.federation.enable.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationEnableMutationOptions<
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

export function getOptionsAdminConfigFederationEnableMutationKey() {
  return ['admin', '/admin/config/federation/enable', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.enable.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationEnableMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.enable.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.enable.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationEnableMutationOptions<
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

export function getPostAdminConfigFederationPrivateMutationKey() {
  return ['admin', '/admin/config/federation/private', 'POST'] as const
}

export function getPostAdminConfigFederationPrivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.private.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.private.post>[0]
      options?: Parameters<typeof client.admin.config.federation.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.private.post>[0]
            options?: Parameters<typeof client.admin.config.federation.private.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationPrivateMutationOptions<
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

export function getOptionsAdminConfigFederationPrivateMutationKey() {
  return ['admin', '/admin/config/federation/private', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationPrivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.private.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.private.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.private.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationPrivateMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.private.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.private.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.private.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.private.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationPrivateMutationOptions<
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

export function getPostAdminConfigFederationShowengagementMutationKey() {
  return ['admin', '/admin/config/federation/showengagement', 'POST'] as const
}

export function getPostAdminConfigFederationShowengagementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.showengagement.post>[0]
      options?: Parameters<typeof client.admin.config.federation.showengagement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationShowengagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.showengagement.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationShowengagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.showengagement.post>[0]
            options?: Parameters<typeof client.admin.config.federation.showengagement.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationShowengagementMutationOptions<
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

export function getOptionsAdminConfigFederationShowengagementMutationKey() {
  return ['admin', '/admin/config/federation/showengagement', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationShowengagementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.showengagement.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationShowengagementMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.showengagement.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationShowengagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.showengagement.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationShowengagementMutationOptions<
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

export function getPostAdminConfigFederationEnablequotesMutationKey() {
  return ['admin', '/admin/config/federation/enablequotes', 'POST'] as const
}

export function getPostAdminConfigFederationEnablequotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.enablequotes.post>[0]
      options?: Parameters<typeof client.admin.config.federation.enablequotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationEnablequotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.enablequotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationEnablequotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.enablequotes.post>[0]
            options?: Parameters<typeof client.admin.config.federation.enablequotes.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationEnablequotesMutationOptions<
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

export function getOptionsAdminConfigFederationEnablequotesMutationKey() {
  return ['admin', '/admin/config/federation/enablequotes', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationEnablequotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.enablequotes.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationEnablequotesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.enablequotes.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationEnablequotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.enablequotes.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationEnablequotesMutationOptions<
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

export function getPostAdminConfigFederationHidefollowersMutationKey() {
  return ['admin', '/admin/config/federation/hidefollowers', 'POST'] as const
}

export function getPostAdminConfigFederationHidefollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.hidefollowers.post>[0]
      options?: Parameters<typeof client.admin.config.federation.hidefollowers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationHidefollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.hidefollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationHidefollowers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.hidefollowers.post>[0]
            options?: Parameters<typeof client.admin.config.federation.hidefollowers.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationHidefollowersMutationOptions<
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

export function getOptionsAdminConfigFederationHidefollowersMutationKey() {
  return ['admin', '/admin/config/federation/hidefollowers', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationHidefollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.hidefollowers.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationHidefollowersMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.hidefollowers.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationHidefollowers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.hidefollowers.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationHidefollowersMutationOptions<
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

export function getPostAdminConfigFederationUsernameMutationKey() {
  return ['admin', '/admin/config/federation/username', 'POST'] as const
}

export function getPostAdminConfigFederationUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.username.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.username.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.username.post>[0]
      options?: Parameters<typeof client.admin.config.federation.username.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.username.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationUsername<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.username.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.username.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.username.post>[0]
            options?: Parameters<typeof client.admin.config.federation.username.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationUsernameMutationOptions<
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

export function getOptionsAdminConfigFederationUsernameMutationKey() {
  return ['admin', '/admin/config/federation/username', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.username.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.username.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.username.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationUsernameMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.username.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationUsername<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.username.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.username.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.username.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationUsernameMutationOptions<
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

export function getPostAdminConfigFederationLivemessageMutationKey() {
  return ['admin', '/admin/config/federation/livemessage', 'POST'] as const
}

export function getPostAdminConfigFederationLivemessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.livemessage.post>[0]
      options?: Parameters<typeof client.admin.config.federation.livemessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationLivemessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.livemessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationLivemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.livemessage.post>[0]
            options?: Parameters<typeof client.admin.config.federation.livemessage.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationLivemessageMutationOptions<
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

export function getOptionsAdminConfigFederationLivemessageMutationKey() {
  return ['admin', '/admin/config/federation/livemessage', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationLivemessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.livemessage.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationLivemessageMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.livemessage.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationLivemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.livemessage.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationLivemessageMutationOptions<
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

export function getPostAdminConfigFederationBlockdomainsMutationKey() {
  return ['admin', '/admin/config/federation/blockdomains', 'POST'] as const
}

export function getPostAdminConfigFederationBlockdomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.federation.blockdomains.post>[0]
      options?: Parameters<typeof client.admin.config.federation.blockdomains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigFederationBlockdomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.federation.blockdomains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigFederationBlockdomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.federation.blockdomains.post>[0]
            options?: Parameters<typeof client.admin.config.federation.blockdomains.post>[1]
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
    const mutationDefaults = getPostAdminConfigFederationBlockdomainsMutationOptions<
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

export function getOptionsAdminConfigFederationBlockdomainsMutationKey() {
  return ['admin', '/admin/config/federation/blockdomains', 'OPTIONS'] as const
}

export function getOptionsAdminConfigFederationBlockdomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.federation.blockdomains.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigFederationBlockdomainsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.federation.blockdomains.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigFederationBlockdomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.federation.blockdomains.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigFederationBlockdomainsMutationOptions<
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

export function getFederationServersQueryKey() {
  return ['federation', '/federation/servers'] as const
}

export function getFederationServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.federation.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.federation.servers.get>>['error'], null>,
>(options?: Parameters<typeof client.federation.servers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.federation.servers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFederationServersQueryKey>
  >({
    queryKey: getFederationServersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.federation.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFederationServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.federation.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.federation.servers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.federation.servers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFederationServersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.federation.servers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFederationServersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminFederationServersQueryKey() {
  return ['admin', '/admin/federation/servers'] as const
}

export function getAdminFederationServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.federation.servers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFederationServersQueryKey>
  >({
    queryKey: getAdminFederationServersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.federation.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFederationServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFederationServersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.federation.servers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFederationServersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminFederationServersMutationKey() {
  return ['admin', '/admin/federation/servers', 'POST'] as const
}

export function getPostAdminFederationServersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.federation.servers.post>[0]
      options?: Parameters<typeof client.admin.federation.servers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFederationServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.federation.servers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminFederationServers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.servers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.federation.servers.post>[0]
            options?: Parameters<typeof client.admin.federation.servers.post>[1]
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
    const mutationDefaults = getPostAdminFederationServersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminFederationServersMutationKey() {
  return ['admin', '/admin/federation/servers', 'OPTIONS'] as const
}

export function getOptionsAdminFederationServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.federation.servers.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.federation.servers.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFederationServersMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.federation.servers.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFederationServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.federation.servers.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.servers.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.federation.servers.options>[0] },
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
    const mutationDefaults = getOptionsAdminFederationServersMutationOptions<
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

export function getDeleteAdminFederationServersIdMutationKey() {
  return ['admin', '/admin/federation/servers/{id}', 'DELETE'] as const
}

export function getDeleteAdminFederationServersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.federation.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminFederationServersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.federation.servers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminFederationServersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.federation.servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminFederationServersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminFederationServersIdMutationKey() {
  return ['admin', '/admin/federation/servers/{id}', 'OPTIONS'] as const
}

export function getOptionsAdminFederationServersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.federation.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.admin.federation.servers>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFederationServersIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.federation.servers(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFederationServersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.federation.servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<ReturnType<typeof client.admin.federation.servers>['options']>[0]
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
    const mutationDefaults = getOptionsAdminFederationServersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAdminFederationServersIdReorderMutationKey() {
  return ['admin', '/admin/federation/servers/{id}/reorder', 'PUT'] as const
}

export function getPutAdminFederationServersIdReorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.federation.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminFederationServersIdReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.federation
        .servers(params)
        .reorder.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminFederationServersIdReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.federation.servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.admin.federation.servers>['reorder']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.federation.servers>['reorder']['put']
            >[1]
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
    const mutationDefaults = getPutAdminFederationServersIdReorderMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminFederationServersIdReorderMutationKey() {
  return ['admin', '/admin/federation/servers/{id}/reorder', 'OPTIONS'] as const
}

export function getOptionsAdminFederationServersIdReorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.federation.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<typeof client.admin.federation.servers>['reorder']['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFederationServersIdReorderMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.federation.servers(params).reorder.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFederationServersIdReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.federation.servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<typeof client.admin.federation.servers>['reorder']['options']
            >[0]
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
    const mutationDefaults = getOptionsAdminFederationServersIdReorderMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminFederationFeatureRequestsQueryKey() {
  return ['admin', '/admin/federation/feature-requests'] as const
}

export function getAdminFederationFeatureRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin.federation)['feature-requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFederationFeatureRequestsQueryKey>
  >({
    queryKey: getAdminFederationFeatureRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.federation['feature-requests'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFederationFeatureRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFederationFeatureRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.federation)['feature-requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminFederationFeatureRequestsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAdminConfigNotificationsDiscordMutationKey() {
  return ['admin', '/admin/config/notifications/discord', 'POST'] as const
}

export function getPostAdminConfigNotificationsDiscordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.notifications.discord.post>[0]
      options?: Parameters<typeof client.admin.config.notifications.discord.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigNotificationsDiscordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.notifications.discord.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigNotificationsDiscord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.notifications.discord.post>[0]
            options?: Parameters<typeof client.admin.config.notifications.discord.post>[1]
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
    const mutationDefaults = getPostAdminConfigNotificationsDiscordMutationOptions<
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

export function getOptionsAdminConfigNotificationsDiscordMutationKey() {
  return ['admin', '/admin/config/notifications/discord', 'OPTIONS'] as const
}

export function getOptionsAdminConfigNotificationsDiscordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.notifications.discord.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigNotificationsDiscordMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.notifications.discord.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigNotificationsDiscord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.notifications.discord.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigNotificationsDiscordMutationOptions<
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

export function getPostAdminConfigNotificationsBrowserMutationKey() {
  return ['admin', '/admin/config/notifications/browser', 'POST'] as const
}

export function getPostAdminConfigNotificationsBrowserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.notifications.browser.post>[0]
      options?: Parameters<typeof client.admin.config.notifications.browser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigNotificationsBrowserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.notifications.browser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigNotificationsBrowser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.notifications.browser.post>[0]
            options?: Parameters<typeof client.admin.config.notifications.browser.post>[1]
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
    const mutationDefaults = getPostAdminConfigNotificationsBrowserMutationOptions<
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

export function getOptionsAdminConfigNotificationsBrowserMutationKey() {
  return ['admin', '/admin/config/notifications/browser', 'OPTIONS'] as const
}

export function getOptionsAdminConfigNotificationsBrowserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.config.notifications.browser.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminConfigNotificationsBrowserMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.config.notifications.browser.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminConfigNotificationsBrowser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.config.notifications.browser.options>[0] },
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
    const mutationDefaults = getOptionsAdminConfigNotificationsBrowserMutationOptions<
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

export function getAdminWebhooksQueryKey() {
  return ['admin', '/admin/webhooks'] as const
}

export function getAdminWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWebhooksQueryKey>
  >({
    queryKey: getAdminWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminWebhooksMutationKey() {
  return ['admin', '/admin/webhooks', 'OPTIONS'] as const
}

export function getOptionsAdminWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.webhooks.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminWebhooksMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.webhooks.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.webhooks.options>[0] },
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
    const mutationDefaults = getOptionsAdminWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminWebhooksDeleteMutationKey() {
  return ['admin', '/admin/webhooks/delete', 'POST'] as const
}

export function getPostAdminWebhooksDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.webhooks.delete.post>[0]
      options?: Parameters<typeof client.admin.webhooks.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWebhooksDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.webhooks.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminWebhooksDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.webhooks.delete.post>[0]
            options?: Parameters<typeof client.admin.webhooks.delete.post>[1]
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
    const mutationDefaults = getPostAdminWebhooksDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminWebhooksDeleteMutationKey() {
  return ['admin', '/admin/webhooks/delete', 'OPTIONS'] as const
}

export function getOptionsAdminWebhooksDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.webhooks.delete.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminWebhooksDeleteMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.webhooks.delete.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminWebhooksDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.webhooks.delete.options>[0] },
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
    const mutationDefaults = getOptionsAdminWebhooksDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminWebhooksCreateMutationKey() {
  return ['admin', '/admin/webhooks/create', 'POST'] as const
}

export function getPostAdminWebhooksCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.webhooks.create.post>[0]
      options?: Parameters<typeof client.admin.webhooks.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWebhooksCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.webhooks.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminWebhooksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.webhooks.create.post>[0]
            options?: Parameters<typeof client.admin.webhooks.create.post>[1]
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
    const mutationDefaults = getPostAdminWebhooksCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminWebhooksCreateMutationKey() {
  return ['admin', '/admin/webhooks/create', 'OPTIONS'] as const
}

export function getOptionsAdminWebhooksCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.create.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.webhooks.create.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.webhooks.create.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminWebhooksCreateMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.webhooks.create.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminWebhooksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.create.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.create.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.webhooks.create.options>[0] },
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
    const mutationDefaults = getOptionsAdminWebhooksCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminAccesstokensQueryKey() {
  return ['admin', '/admin/accesstokens'] as const
}

export function getAdminAccesstokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.accesstokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.accesstokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.accesstokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAccesstokensQueryKey>
  >({
    queryKey: getAdminAccesstokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.accesstokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminAccesstokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.accesstokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.accesstokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminAccesstokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.accesstokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminAccesstokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminAccesstokensMutationKey() {
  return ['admin', '/admin/accesstokens', 'OPTIONS'] as const
}

export function getOptionsAdminAccesstokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.accesstokens.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.accesstokens.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminAccesstokensMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.accesstokens.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminAccesstokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.accesstokens.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.accesstokens.options>[0] },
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
    const mutationDefaults = getOptionsAdminAccesstokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminAccesstokensDeleteMutationKey() {
  return ['admin', '/admin/accesstokens/delete', 'POST'] as const
}

export function getPostAdminAccesstokensDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.accesstokens.delete.post>[0]
      options?: Parameters<typeof client.admin.accesstokens.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminAccesstokensDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.accesstokens.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminAccesstokensDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.accesstokens.delete.post>[0]
            options?: Parameters<typeof client.admin.accesstokens.delete.post>[1]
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
    const mutationDefaults = getPostAdminAccesstokensDeleteMutationOptions<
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

export function getOptionsAdminAccesstokensDeleteMutationKey() {
  return ['admin', '/admin/accesstokens/delete', 'OPTIONS'] as const
}

export function getOptionsAdminAccesstokensDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.accesstokens.delete.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminAccesstokensDeleteMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.accesstokens.delete.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminAccesstokensDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.accesstokens.delete.options>[0] },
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
    const mutationDefaults = getOptionsAdminAccesstokensDeleteMutationOptions<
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

export function getPostAdminAccesstokensCreateMutationKey() {
  return ['admin', '/admin/accesstokens/create', 'POST'] as const
}

export function getPostAdminAccesstokensCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.accesstokens.create.post>[0]
      options?: Parameters<typeof client.admin.accesstokens.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminAccesstokensCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.accesstokens.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminAccesstokensCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.accesstokens.create.post>[0]
            options?: Parameters<typeof client.admin.accesstokens.create.post>[1]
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
    const mutationDefaults = getPostAdminAccesstokensCreateMutationOptions<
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

export function getOptionsAdminAccesstokensCreateMutationKey() {
  return ['admin', '/admin/accesstokens/create', 'OPTIONS'] as const
}

export function getOptionsAdminAccesstokensCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.accesstokens.create.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminAccesstokensCreateMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.accesstokens.create.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminAccesstokensCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.accesstokens.create.options>[0] },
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
    const mutationDefaults = getOptionsAdminAccesstokensCreateMutationOptions<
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

export function getPostAdminYpResetMutationKey() {
  return ['admin', '/admin/yp/reset', 'POST'] as const
}

export function getPostAdminYpResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.yp.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.yp.reset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.yp.reset.post>[0]
      options?: Parameters<typeof client.admin.yp.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminYpResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.yp.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminYpReset<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.yp.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.yp.reset.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.yp.reset.post>[0]
            options?: Parameters<typeof client.admin.yp.reset.post>[1]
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
    const mutationDefaults = getPostAdminYpResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminYpResetMutationKey() {
  return ['admin', '/admin/yp/reset', 'OPTIONS'] as const
}

export function getOptionsAdminYpResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.yp.reset.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.yp.reset.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.yp.reset.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminYpResetMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.yp.reset.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminYpReset<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.yp.reset.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.yp.reset.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.yp.reset.options>[0] },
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
    const mutationDefaults = getOptionsAdminYpResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminMetricsVideoQueryKey() {
  return ['admin', '/admin/metrics/video'] as const
}

export function getAdminMetricsVideoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.metrics.video.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.metrics.video.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.metrics.video.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminMetricsVideoQueryKey>
  >({
    queryKey: getAdminMetricsVideoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.metrics.video.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminMetricsVideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.metrics.video.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.metrics.video.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminMetricsVideoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.metrics.video.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminMetricsVideoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminMetricsVideoMutationKey() {
  return ['admin', '/admin/metrics/video', 'OPTIONS'] as const
}

export function getOptionsAdminMetricsVideoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.metrics.video.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.metrics.video.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminMetricsVideoMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.metrics.video.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminMetricsVideo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.metrics.video.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.metrics.video.options>[0] },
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
    const mutationDefaults = getOptionsAdminMetricsVideoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminPrometheusQueryKey() {
  return ['admin', '/admin/prometheus'] as const
}

export function getAdminPrometheusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.prometheus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPrometheusQueryKey>
  >({
    queryKey: getAdminPrometheusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.prometheus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminPrometheus<
  TData = Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminPrometheusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.prometheus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPrometheusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminPrometheusMutationKey() {
  return ['admin', '/admin/prometheus', 'PUT'] as const
}

export function getPutAdminPrometheusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.prometheus.put>[0]
      options?: Parameters<typeof client.admin.prometheus.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminPrometheusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.prometheus.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.prometheus.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.prometheus.put>[0]
            options?: Parameters<typeof client.admin.prometheus.put>[1]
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
    const mutationDefaults = getPutAdminPrometheusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminPrometheusMutationKey() {
  return ['admin', '/admin/prometheus', 'POST'] as const
}

export function getPostAdminPrometheusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.prometheus.post>[0]
      options?: Parameters<typeof client.admin.prometheus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPrometheusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.prometheus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.prometheus.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.prometheus.post>[0]
            options?: Parameters<typeof client.admin.prometheus.post>[1]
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
    const mutationDefaults = getPostAdminPrometheusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminPrometheusMutationKey() {
  return ['admin', '/admin/prometheus', 'DELETE'] as const
}

export function getDeleteAdminPrometheusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.prometheus.delete>[0]
      options?: Parameters<typeof client.admin.prometheus.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminPrometheusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.prometheus.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.prometheus.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.prometheus.delete>[0]
            options?: Parameters<typeof client.admin.prometheus.delete>[1]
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
    const mutationDefaults = getDeleteAdminPrometheusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminPrometheusMutationKey() {
  return ['admin', '/admin/prometheus', 'OPTIONS'] as const
}

export function getOptionsAdminPrometheusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.admin.prometheus.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminPrometheusMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.prometheus.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.prometheus.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.prometheus.options>[0] },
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
    const mutationDefaults = getOptionsAdminPrometheusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminFederationSendMutationKey() {
  return ['admin', '/admin/federation/send', 'POST'] as const
}

export function getPostAdminFederationSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.federation.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.federation.send.post>[0]
      options?: Parameters<typeof client.admin.federation.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFederationSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.federation.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminFederationSend<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.federation.send.post>[0]
            options?: Parameters<typeof client.admin.federation.send.post>[1]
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
    const mutationDefaults = getPostAdminFederationSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAdminFederationSendMutationKey() {
  return ['admin', '/admin/federation/send', 'OPTIONS'] as const
}

export function getOptionsAdminFederationSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.send.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.send.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.federation.send.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFederationSendMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.federation.send.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFederationSend<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.send.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.send.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.federation.send.options>[0] },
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
    const mutationDefaults = getOptionsAdminFederationSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminFederationActionsQueryKey(
  options?: Parameters<typeof client.admin.federation.actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/federation/actions', keyArgs] as const
}

export function getAdminFederationActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.actions.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.federation.actions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFederationActionsQueryKey>
  >({
    queryKey: getAdminFederationActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.federation.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminFederationActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.actions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminFederationActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.federation.actions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFederationActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAdminFederationActionsMutationKey() {
  return ['admin', '/admin/federation/actions', 'OPTIONS'] as const
}

export function getOptionsAdminFederationActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.federation.actions.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.actions.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.admin.federation.actions.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAdminFederationActionsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.admin.federation.actions.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAdminFederationActions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.federation.actions.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.federation.actions.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.admin.federation.actions.options>[0] },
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
    const mutationDefaults = getOptionsAdminFederationActionsMutationOptions<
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

export function getPostIntegrationsChatSystemMutationKey() {
  return ['integrations', '/integrations/chat/system', 'POST'] as const
}

export function getPostIntegrationsChatSystemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.system.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.system.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.chat.system.post>[0]
      options?: Parameters<typeof client.integrations.chat.system.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsChatSystemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.chat.system.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsChatSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.system.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.system.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.chat.system.post>[0]
            options?: Parameters<typeof client.integrations.chat.system.post>[1]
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
    const mutationDefaults = getPostIntegrationsChatSystemMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsIntegrationsChatSystemMutationKey() {
  return ['integrations', '/integrations/chat/system', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatSystemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.system.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.system.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.chat.system.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatSystemMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.system.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChatSystem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.system.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.system.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.chat.system.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsChatSystemMutationOptions<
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

export function getPostIntegrationsChatSystemClientClientIdMutationKey() {
  return ['integrations', '/integrations/chat/system/client/{clientId}', 'POST'] as const
}

export function getPostIntegrationsChatSystemClientClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations.chat.system.client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[0]
      options?: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsChatSystemClientClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.chat.system
        .client(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsChatSystemClientClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integrations.chat.system.client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.integrations.chat.system.client>['post']
            >[1]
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
    const mutationDefaults = getPostIntegrationsChatSystemClientClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsIntegrationsChatSystemClientClientIdMutationKey() {
  return ['integrations', '/integrations/chat/system/client/{clientId}', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatSystemClientClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations.chat.system.client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<ReturnType<typeof client.integrations.chat.system.client>['options']>[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatSystemClientClientIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.system.client(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChatSystemClientClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integrations.chat.system.client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<typeof client.integrations.chat.system.client>['options']
            >[0]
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
    const mutationDefaults = getOptionsIntegrationsChatSystemClientClientIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIntegrationsChatUserMutationKey() {
  return ['integrations', '/integrations/chat/user', 'POST'] as const
}

export function getPostIntegrationsChatUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.user.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.integrations.chat.user.post>[0]
      options?: Parameters<typeof client.integrations.chat.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsChatUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.chat.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsChatUser<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.user.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.integrations.chat.user.post>[0]
            options?: Parameters<typeof client.integrations.chat.user.post>[1]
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
    const mutationDefaults = getPostIntegrationsChatUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsIntegrationsChatUserMutationKey() {
  return ['integrations', '/integrations/chat/user', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.user.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.user.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.chat.user.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatUserMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.user.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChatUser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.user.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.user.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.chat.user.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsChatUserMutationOptions<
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

export function getPostIntegrationsChatSendMutationKey() {
  return ['integrations', '/integrations/chat/send', 'POST'] as const
}

export function getPostIntegrationsChatSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.send.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.chat.send.post>[0]
      options?: Parameters<typeof client.integrations.chat.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsChatSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.chat.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsChatSend<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.chat.send.post>[0]
            options?: Parameters<typeof client.integrations.chat.send.post>[1]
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
    const mutationDefaults = getPostIntegrationsChatSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsIntegrationsChatSendMutationKey() {
  return ['integrations', '/integrations/chat/send', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.send.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.send.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.chat.send.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatSendMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.send.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChatSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.send.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.send.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.chat.send.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsChatSendMutationOptions<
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

export function getPostIntegrationsChatActionMutationKey() {
  return ['integrations', '/integrations/chat/action', 'POST'] as const
}

export function getPostIntegrationsChatActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.action.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.action.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.chat.action.post>[0]
      options?: Parameters<typeof client.integrations.chat.action.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsChatActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.chat.action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsChatAction<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.action.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.action.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.chat.action.post>[0]
            options?: Parameters<typeof client.integrations.chat.action.post>[1]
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
    const mutationDefaults = getPostIntegrationsChatActionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsIntegrationsChatActionMutationKey() {
  return ['integrations', '/integrations/chat/action', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.action.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.action.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.chat.action.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatActionMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.action.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChatAction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.action.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.action.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.chat.action.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsChatActionMutationOptions<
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

export function getPostIntegrationsChatMessagevisibilityMutationKey() {
  return ['integrations', '/integrations/chat/messagevisibility', 'POST'] as const
}

export function getPostIntegrationsChatMessagevisibilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.chat.messagevisibility.post>[0]
      options?: Parameters<typeof client.integrations.chat.messagevisibility.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsChatMessagevisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.chat.messagevisibility.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.chat.messagevisibility.post>[0]
            options?: Parameters<typeof client.integrations.chat.messagevisibility.post>[1]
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
    const mutationDefaults = getPostIntegrationsChatMessagevisibilityMutationOptions<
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

export function getOptionsIntegrationsChatMessagevisibilityMutationKey() {
  return ['integrations', '/integrations/chat/messagevisibility', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatMessagevisibilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.chat.messagevisibility.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatMessagevisibilityMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.messagevisibility.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.chat.messagevisibility.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsChatMessagevisibilityMutationOptions<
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

export function getIntegrationsStatusQueryKey() {
  return ['integrations', '/integrations/status'] as const
}

export function getIntegrationsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.status.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsStatusQueryKey>
  >({
    queryKey: getIntegrationsStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrationsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationsStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationsStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIntegrationsStreamtitleMutationKey() {
  return ['integrations', '/integrations/streamtitle', 'POST'] as const
}

export function getPostIntegrationsStreamtitleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.streamtitle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.streamtitle.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.streamtitle.post>[0]
      options?: Parameters<typeof client.integrations.streamtitle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsStreamtitleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.streamtitle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntegrationsStreamtitle<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.streamtitle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.streamtitle.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.streamtitle.post>[0]
            options?: Parameters<typeof client.integrations.streamtitle.post>[1]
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
    const mutationDefaults = getPostIntegrationsStreamtitleMutationOptions<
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

export function getOptionsIntegrationsStreamtitleMutationKey() {
  return ['integrations', '/integrations/streamtitle', 'OPTIONS'] as const
}

export function getOptionsIntegrationsStreamtitleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.streamtitle.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.streamtitle.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.streamtitle.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsStreamtitleMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.streamtitle.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsStreamtitle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.streamtitle.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.streamtitle.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.streamtitle.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsStreamtitleMutationOptions<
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

export function getIntegrationsChatQueryKey() {
  return ['integrations', '/integrations/chat'] as const
}

export function getIntegrationsChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.chat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.chat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.chat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsChatQueryKey>
  >({
    queryKey: getIntegrationsChatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.chat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrationsChat<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.chat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationsChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.chat.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationsChatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsIntegrationsChatMutationKey() {
  return ['integrations', '/integrations/chat', 'OPTIONS'] as const
}

export function getOptionsIntegrationsChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.chat.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.integrations.chat.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsChatMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.chat.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsChat<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.chat.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.chat.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIntegrationsClientsQueryKey() {
  return ['integrations', '/integrations/clients'] as const
}

export function getIntegrationsClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsClientsQueryKey>
  >({
    queryKey: getIntegrationsClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrationsClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.clients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationsClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.clients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationsClientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsIntegrationsClientsMutationKey() {
  return ['integrations', '/integrations/clients', 'OPTIONS'] as const
}

export function getOptionsIntegrationsClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.clients.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.integrations.clients.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIntegrationsClientsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.integrations.clients.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIntegrationsClients<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.clients.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.integrations.clients.options>[0] },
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
    const mutationDefaults = getOptionsIntegrationsClientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIntegrationsModerationChatUserUserIdQueryKey(
  params: Parameters<typeof client.integrations.moderation.chat.user>[0],
) {
  return ['integrations', '/integrations/moderation/chat/user/{userId}', params] as const
}

export function getIntegrationsModerationChatUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.moderation.chat.user>[0],
  options?: Parameters<ReturnType<typeof client.integrations.moderation.chat.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsModerationChatUserUserIdQueryKey>
  >({
    queryKey: getIntegrationsModerationChatUserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.moderation.chat
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrationsModerationChatUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.integrations.moderation.chat.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationsModerationChatUserUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations.moderation.chat.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntegrationsModerationChatUserUserIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getModerationChatUserUserIdQueryKey(
  params: Parameters<typeof client.moderation.chat.user>[0],
  options: Parameters<ReturnType<typeof client.moderation.chat.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/chat/user/{userId}', params, keyArgs] as const
}

export function getModerationChatUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.moderation.chat.user>[0],
  options: Parameters<ReturnType<typeof client.moderation.chat.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModerationChatUserUserIdQueryKey>
  >({
    queryKey: getModerationChatUserUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.chat
        .user(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModerationChatUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.moderation.chat.user>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModerationChatUserUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.moderation.chat.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getModerationChatUserUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAuthIndieauthMutationKey() {
  return ['auth', '/auth/indieauth', 'POST'] as const
}

export function getPostAuthIndieauthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.indieauth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.indieauth.post>[0]
      options: Parameters<typeof client.auth.indieauth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthIndieauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.indieauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthIndieauth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.indieauth.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.indieauth.post>[0]
            options: Parameters<typeof client.auth.indieauth.post>[1]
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
    const mutationDefaults = getPostAuthIndieauthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthIndieauthCallbackQueryKey(
  options: Parameters<typeof client.auth.indieauth.callback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/indieauth/callback', keyArgs] as const
}

export function getAuthIndieauthCallbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>['error'], null>,
>(options: Parameters<typeof client.auth.indieauth.callback.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthIndieauthCallbackQueryKey>
  >({
    queryKey: getAuthIndieauthCallbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.indieauth.callback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthIndieauthCallback<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthIndieauthCallbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.auth.indieauth.callback.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthIndieauthCallbackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthProviderIndieauthQueryKey(
  options: Parameters<typeof client.auth.provider.indieauth.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/provider/indieauth', keyArgs] as const
}

export function getAuthProviderIndieauthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>['error'], null>,
>(options: Parameters<typeof client.auth.provider.indieauth.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthProviderIndieauthQueryKey>
  >({
    queryKey: getAuthProviderIndieauthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.provider.indieauth.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthProviderIndieauth<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthProviderIndieauthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.auth.provider.indieauth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthProviderIndieauthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAuthProviderIndieauthMutationKey() {
  return ['auth', '/auth/provider/indieauth', 'POST'] as const
}

export function getPostAuthProviderIndieauthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.provider.indieauth.post>[0]
      options?: Parameters<typeof client.auth.provider.indieauth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthProviderIndieauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.provider.indieauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthProviderIndieauth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.provider.indieauth.post>[0]
            options?: Parameters<typeof client.auth.provider.indieauth.post>[1]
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
    const mutationDefaults = getPostAuthProviderIndieauthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthFediverseMutationKey() {
  return ['auth', '/auth/fediverse', 'POST'] as const
}

export function getPostAuthFediverseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.fediverse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.fediverse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.fediverse.post>[0]
      options: Parameters<typeof client.auth.fediverse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthFediverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.fediverse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthFediverse<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.fediverse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.fediverse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.fediverse.post>[0]
            options: Parameters<typeof client.auth.fediverse.post>[1]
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
    const mutationDefaults = getPostAuthFediverseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthFediverseVerifyMutationKey() {
  return ['auth', '/auth/fediverse/verify', 'POST'] as const
}

export function getPostAuthFediverseVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.fediverse.verify.post>[0]
      options?: Parameters<typeof client.auth.fediverse.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthFediverseVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.fediverse.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthFediverseVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.fediverse.verify.post>[0]
            options?: Parameters<typeof client.auth.fediverse.verify.post>[1]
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
    const mutationDefaults = getPostAuthFediverseVerifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
