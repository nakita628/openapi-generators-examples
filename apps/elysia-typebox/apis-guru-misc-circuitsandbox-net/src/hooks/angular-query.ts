import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getRtcKey() {
  return ['rtc'] as const
}

export function getSpacesKey() {
  return ['spaces'] as const
}

export function getTelephonyKey() {
  return ['telephony'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getConversationsQueryKey(options?: Parameters<typeof client.conversations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations', keyArgs] as const
}

export function getConversationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsQueryKey>
  >({
    queryKey: getConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getConversationsByIdsQueryKey(
  options: Parameters<typeof client.conversations.byIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/byIds', keyArgs] as const
}

export function getConversationsByIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.byIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.byIds.get>>['error'], null>,
>(options: Parameters<typeof client.conversations.byIds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.byIds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsByIdsQueryKey>
  >({
    queryKey: getConversationsByIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.byIds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsByIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.byIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.byIds.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.byIds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsByIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.byIds.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConversationsByIdsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getConversationsCommunityQueryKey(
  options?: Parameters<typeof client.conversations.community.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/community', keyArgs] as const
}

export function getConversationsCommunityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.community.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.community.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.community.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsCommunityQueryKey>
  >({
    queryKey: getConversationsCommunityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.community.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsCommunity<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.community.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.community.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCommunityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.community.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsCommunityQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConversationsCommunityMutationKey() {
  return ['conversations', '/conversations/community', 'POST'] as const
}

export function getPostConversationsCommunityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.community.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.community.post>[0]
      options?: Parameters<typeof client.conversations.community.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCommunityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.community.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsCommunity<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.community.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.community.post>[0]
          options?: Parameters<typeof client.conversations.community.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsCommunityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutConversationsCommunityConvIdMutationKey() {
  return ['conversations', '/conversations/community/{convId}', 'PUT'] as const
}

export function getPutConversationsCommunityConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.community>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsCommunityConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.community(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutConversationsCommunityConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.community>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsCommunityConvIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsCommunityConvIdJoinMutationKey() {
  return ['conversations', '/conversations/community/{convId}/join', 'POST'] as const
}

export function getPostConversationsCommunityConvIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.community>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCommunityConvIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.community(params).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsCommunityConvIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.community>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsCommunityConvIdJoinMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsCommunityConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/community/{convId}/participants', 'POST'] as const
}

export function getPostConversationsCommunityConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.community>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.community>['participants']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.conversations.community>['participants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCommunityConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .community(params)
        .participants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsCommunityConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.community>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.conversations.community>['participants']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.conversations.community>['participants']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsCommunityConvIdParticipantsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsCommunityConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/community/{convId}/participants', 'DELETE'] as const
}

export function getDeleteConversationsCommunityConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.community>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.conversations.community>['participants']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.conversations.community>['participants']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsCommunityConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .community(params)
        .participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsCommunityConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.community>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.conversations.community>['participants']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.conversations.community>['participants']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsCommunityConvIdParticipantsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsConversationdetailsQueryKey(
  options: Parameters<typeof client.conversations.conversationdetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversationdetails', keyArgs] as const
}

export function getConversationsConversationdetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.conversations.conversationdetails.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversationdetailsQueryKey>
  >({
    queryKey: getConversationsConversationdetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversationdetails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConversationdetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversationdetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.conversationdetails.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConversationsConversationdetailsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getConversationsDirectQueryKey(
  options: Parameters<typeof client.conversations.direct.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/direct', keyArgs] as const
}

export function getConversationsDirectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.direct.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.get>>['error'], null>,
>(options: Parameters<typeof client.conversations.direct.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.direct.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsDirectQueryKey>
  >({
    queryKey: getConversationsDirectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.direct.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsDirect<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.direct.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.direct.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsDirectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.direct.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConversationsDirectQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConversationsDirectMutationKey() {
  return ['conversations', '/conversations/direct', 'POST'] as const
}

export function getPostConversationsDirectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.direct.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.direct.post>[0]
      options?: Parameters<typeof client.conversations.direct.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsDirectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.direct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsDirect<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.direct.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.direct.post>[0]
          options?: Parameters<typeof client.conversations.direct.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsDirectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsFavoriteQueryKey() {
  return ['conversations', '/conversations/favorite'] as const
}

export function getConversationsFavoriteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.favorite.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.favorite.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.favorite.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.favorite.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsFavoriteQueryKey>
  >({
    queryKey: getConversationsFavoriteQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.favorite.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsFavorite<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.favorite.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.favorite.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.favorite.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsFavoriteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.favorite.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsFavoriteQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConversationsGroupMutationKey() {
  return ['conversations', '/conversations/group', 'POST'] as const
}

export function getPostConversationsGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.group.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.group.post>[0]
      options?: Parameters<typeof client.conversations.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.group.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.group.post>[0]
          options?: Parameters<typeof client.conversations.group.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutConversationsGroupConvIdMutationKey() {
  return ['conversations', '/conversations/group/{convId}', 'PUT'] as const
}

export function getPutConversationsGroupConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsGroupConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.group(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutConversationsGroupConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.group>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsGroupConvIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsGroupConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/group/{convId}/participants', 'POST'] as const
}

export function getPostConversationsGroupConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsGroupConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .group(params)
        .participants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsGroupConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.group>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.conversations.group>['participants']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsGroupConvIdParticipantsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsGroupConvIdParticipantsMutationKey() {
  return ['conversations', '/conversations/group/{convId}/participants', 'DELETE'] as const
}

export function getDeleteConversationsGroupConvIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.group>['participants']['delete']>[0]
      options: Parameters<
        ReturnType<typeof client.conversations.group>['participants']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsGroupConvIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .group(params)
        .participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsGroupConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.group>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.conversations.group>['participants']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.conversations.group>['participants']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsGroupConvIdParticipantsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsLabelLabelIdQueryKey(
  params: Parameters<typeof client.conversations.label>[0],
  options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/label/{labelId}', params, keyArgs] as const
}

export function getConversationsLabelLabelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.label>[0],
  options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsLabelLabelIdQueryKey>
  >({
    queryKey: getConversationsLabelLabelIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations
        .label(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsLabelLabelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations.label>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsLabelLabelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsLabelLabelIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getConversationsMessagesFlagQueryKey() {
  return ['conversations', '/conversations/messages/flag'] as const
}

export function getConversationsMessagesFlagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.conversations.messages.flag.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsMessagesFlagQueryKey>
  >({
    queryKey: getConversationsMessagesFlagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.messages.flag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsMessagesFlag<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsMessagesFlagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.messages.flag.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsMessagesFlagQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getConversationsMessagesItemIdQueryKey(
  params: Parameters<typeof client.conversations.messages>[0],
) {
  return ['conversations', '/conversations/messages/{itemId}', params] as const
}

export function getConversationsMessagesItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsMessagesItemIdQueryKey>
  >({
    queryKey: getConversationsMessagesItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsMessagesItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations.messages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsMessagesItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsMessagesItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostConversationsModerateConvIdMutationKey() {
  return ['conversations', '/conversations/moderate/{convId}', 'POST'] as const
}

export function getPostConversationsModerateConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.moderate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsModerateConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.moderate(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsModerateConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.moderate>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsModerateConvIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsResolveinvitetokenQueryKey(
  options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/resolveinvitetoken', keyArgs] as const
}

export function getConversationsResolveinvitetokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsResolveinvitetokenQueryKey>
  >({
    queryKey: getConversationsResolveinvitetokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.resolveinvitetoken.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsResolveinvitetoken<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsResolveinvitetokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConversationsResolveinvitetokenQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getConversationsSearchQueryKey(
  options: Parameters<typeof client.conversations.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/search', keyArgs] as const
}

export function getConversationsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(options: Parameters<typeof client.conversations.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsSearchQueryKey>
  >({
    queryKey: getConversationsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConversationsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConversationsUnmoderateConvIdMutationKey() {
  return ['conversations', '/conversations/unmoderate/{convId}', 'POST'] as const
}

export function getPostConversationsUnmoderateConvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.unmoderate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsUnmoderateConvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.unmoderate(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsUnmoderateConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.unmoderate>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsUnmoderateConvIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsConvIdQueryKey(params: Parameters<typeof client.conversations>[0]) {
  return ['conversations', '/conversations/{convId}', params] as const
}

export function getConversationsConvIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConvIdQueryKey>
  >({
    queryKey: getConversationsConvIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConvIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsConvIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostConversationsConvIdArchiveMutationKey() {
  return ['conversations', '/conversations/{convId}/archive', 'POST'] as const
}

export function getPostConversationsConvIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdArchiveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdArchiveMutationKey() {
  return ['conversations', '/conversations/{convId}/archive', 'DELETE'] as const
}

export function getDeleteConversationsConvIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdArchiveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsConvIdConversationdetailsQueryKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{convId}/conversationdetails', params] as const
}

export function getConversationsConvIdConversationdetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['conversationdetails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConvIdConversationdetailsQueryKey>
  >({
    queryKey: getConversationsConvIdConversationdetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .conversationdetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConvIdConversationdetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConvIdConversationdetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['conversationdetails']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsConvIdConversationdetailsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostConversationsConvIdFavoriteMutationKey() {
  return ['conversations', '/conversations/{convId}/favorite', 'POST'] as const
}

export function getPostConversationsConvIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).favorite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdFavoriteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdFavoriteMutationKey() {
  return ['conversations', '/conversations/{convId}/favorite', 'DELETE'] as const
}

export function getDeleteConversationsConvIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).favorite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdFavoriteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsConvIdItemsQueryKey(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{convId}/items', params, keyArgs] as const
}

export function getConversationsConvIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConvIdItemsQueryKey>
  >({
    queryKey: getConversationsConvIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConvIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConvIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsConvIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostConversationsConvIdLabelMutationKey() {
  return ['conversations', '/conversations/{convId}/label', 'POST'] as const
}

export function getPostConversationsConvIdLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).label.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdLabelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdLabelLabelIdMutationKey() {
  return ['conversations', '/conversations/{convId}/label/{labelId}', 'DELETE'] as const
}

export function getDeleteConversationsConvIdLabelLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['label']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdLabelLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .label(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdLabelLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['label']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdLabelLabelIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsConvIdMessagesMutationKey() {
  return ['conversations', '/conversations/{convId}/messages', 'POST'] as const
}

export function getPostConversationsConvIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdMessagesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsConvIdMessagesFlagQueryKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{convId}/messages/flag', params] as const
}

export function getConversationsConvIdMessagesFlagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['flag']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConvIdMessagesFlagQueryKey>
  >({
    queryKey: getConversationsConvIdMessagesFlagQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .messages.flag.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConvIdMessagesFlag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConvIdMessagesFlagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['flag']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsConvIdMessagesFlagQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutConversationsConvIdMessagesItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'PUT'] as const
}

export function getPutConversationsConvIdMessagesItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConvIdMessagesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsConvIdMessagesItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsConvIdMessagesItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'POST'] as const
}

export function getPostConversationsConvIdMessagesItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdMessagesItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdMessagesItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'DELETE'] as const
}

export function getDeleteConversationsConvIdMessagesItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdMessagesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdMessagesItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsConvIdMessagesItemIdFlagMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/flag', 'POST'] as const
}

export function getPostConversationsConvIdMessagesItemIdFlagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesItemIdFlagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .flag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdMessagesItemIdFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdMessagesItemIdFlagMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdMessagesItemIdFlagMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/flag', 'DELETE'] as const
}

export function getDeleteConversationsConvIdMessagesItemIdFlagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdMessagesItemIdFlagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .flag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdMessagesItemIdFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdMessagesItemIdFlagMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsConvIdMessagesItemIdLikeMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/like', 'POST'] as const
}

export function getPostConversationsConvIdMessagesItemIdLikeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdMessagesItemIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .like.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdMessagesItemIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdMessagesItemIdLikeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdMessagesItemIdLikeMutationKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/like', 'DELETE'] as const
}

export function getDeleteConversationsConvIdMessagesItemIdLikeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdMessagesItemIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .messages(params2)
        .like.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdMessagesItemIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdMessagesItemIdLikeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConversationsConvIdModeratorsMutationKey() {
  return ['conversations', '/conversations/{convId}/moderators', 'POST'] as const
}

export function getPostConversationsConvIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdModeratorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdModeratorsMutationKey() {
  return ['conversations', '/conversations/{convId}/moderators', 'DELETE'] as const
}

export function getDeleteConversationsConvIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdModeratorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConversationsConvIdParticipantsQueryKey(
  params: Parameters<typeof client.conversations>[0],
  options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{convId}/participants', params, keyArgs] as const
}

export function getConversationsConvIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConvIdParticipantsQueryKey>
  >({
    queryKey: getConversationsConvIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .participants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConvIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConvIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConversationsConvIdParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getConversationsConvIdPinsQueryKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{convId}/pins', params] as const
}

export function getConversationsConvIdPinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['pins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConvIdPinsQueryKey>
  >({
    queryKey: getConversationsConvIdPinsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .pins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConversationsConvIdPins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConvIdPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['pins']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsConvIdPinsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostConversationsConvIdPinsItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/pins/{itemId}', 'POST'] as const
}

export function getPostConversationsConvIdPinsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['pins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConvIdPinsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).pins(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConversationsConvIdPinsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['pins']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['pins']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConvIdPinsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteConversationsConvIdPinsItemIdMutationKey() {
  return ['conversations', '/conversations/{convId}/pins/{itemId}', 'DELETE'] as const
}

export function getDeleteConversationsConvIdPinsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['pins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConvIdPinsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).pins(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConversationsConvIdPinsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['pins']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConvIdPinsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRtcSessionsQueryKey() {
  return ['rtc', '/rtc/sessions'] as const
}

export function getRtcSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rtc.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.rtc.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRtcSessionsQueryKey>
  >({
    queryKey: getRtcSessionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rtc.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRtcSessions<
  TData = Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rtc.sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRtcSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rtc.sessions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRtcSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSpacesQueryKey(options?: Parameters<typeof client.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces', keyArgs] as const
}

export function getSpacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(options?: Parameters<typeof client.spaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesQueryKey>
  >({
    queryKey: getSpacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpaces<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSpacesCreateMutationKey() {
  return ['spaces', '/spaces/create', 'POST'] as const
}

export function getPostSpacesCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spaces.create.post>[0]
      options?: Parameters<typeof client.spaces.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.spaces.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.spaces.create.post>[0]
          options?: Parameters<typeof client.spaces.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesDirectoryQueryKey(
  options: Parameters<typeof client.spaces.directory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/directory', keyArgs] as const
}

export function getSpacesDirectoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.directory.get>>['error'], null>,
>(options: Parameters<typeof client.spaces.directory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesDirectoryQueryKey>
  >({
    queryKey: getSpacesDirectoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.directory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesDirectory<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.directory.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesDirectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.directory.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpacesDirectoryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSpacesExistsNameQueryKey(params: Parameters<typeof client.spaces.exists>[0]) {
  return ['spaces', '/spaces/exists/{name}', params] as const
}

export function getSpacesExistsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.exists>[0],
  options?: Parameters<ReturnType<typeof client.spaces.exists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesExistsNameQueryKey>
  >({
    queryKey: getSpacesExistsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces
        .exists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesExistsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces.exists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesExistsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces.exists>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesExistsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSpacesFlagItemIdMutationKey() {
  return ['spaces', '/spaces/flag/{itemId}', 'PUT'] as const
}

export function getPutSpacesFlagItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.flag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesFlagItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.flag(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesFlagItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.flag>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesFlagItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesFlaggedQueryKey(options: Parameters<typeof client.spaces.flagged.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/flagged', keyArgs] as const
}

export function getSpacesFlaggedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.flagged.get>>['error'], null>,
>(options: Parameters<typeof client.spaces.flagged.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesFlaggedQueryKey>
  >({
    queryKey: getSpacesFlaggedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.flagged.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesFlagged<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.flagged.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesFlaggedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.flagged.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpacesFlaggedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSpacesIdsQueryKey(options: Parameters<typeof client.spaces.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/ids', keyArgs] as const
}

export function getSpacesIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.ids.get>>['error'], null>,
>(options: Parameters<typeof client.spaces.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdsQueryKey>
  >({
    queryKey: getSpacesIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesIds<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.ids.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.ids.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpacesIdsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteSpacesItemItemIdMutationKey() {
  return ['spaces', '/spaces/item/{itemId}', 'DELETE'] as const
}

export function getDeleteSpacesItemItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.item>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesItemItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.item(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSpacesItemItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.item>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesItemItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesLikeItemIdMutationKey() {
  return ['spaces', '/spaces/like/{itemId}', 'PUT'] as const
}

export function getPutSpacesLikeItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.like>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesLikeItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.like(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesLikeItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.like>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesLikeItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesLikesItemIdQueryKey(
  params: Parameters<typeof client.spaces.likes>[0],
  options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/likes/{itemId}', params, keyArgs] as const
}

export function getSpacesLikesItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.likes>[0],
  options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesLikesItemIdQueryKey>
  >({
    queryKey: getSpacesLikesItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces
        .likes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesLikesItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces.likes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesLikesItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesLikesItemIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSpacesSearchAddRecentMutationKey() {
  return ['spaces', '/spaces/search/add/recent', 'PUT'] as const
}

export function getPutSpacesSearchAddRecentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.spaces.search.add.recent.put>[0]
      options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSearchAddRecentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.search.add.recent.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesSearchAddRecent<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.spaces.search.add.recent.put>[0]
          options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesSearchAddRecentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesSearchCancelSearchIdMutationKey() {
  return ['spaces', '/spaces/search/cancel/{searchId}', 'PUT'] as const
}

export function getPutSpacesSearchCancelSearchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.search.cancel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSearchCancelSearchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.search.cancel(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesSearchCancelSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.search.cancel>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesSearchCancelSearchIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesSearchRecentQueryKey() {
  return ['spaces', '/spaces/search/recent'] as const
}

export function getSpacesSearchRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.recent.get>>['error'], null>,
>(options?: Parameters<typeof client.spaces.search.recent.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.search.recent.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSearchRecentQueryKey>
  >({
    queryKey: getSpacesSearchRecentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.search.recent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSearchRecent<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.recent.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.spaces.search.recent.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSearchRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.search.recent.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesSearchRecentQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSpacesSearchStartBasicQueryKey(
  options: Parameters<typeof client.spaces.search.startBasic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/search/startBasic', keyArgs] as const
}

export function getSpacesSearchStartBasicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>['error'], null>,
>(options: Parameters<typeof client.spaces.search.startBasic.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSearchStartBasicQueryKey>
  >({
    queryKey: getSpacesSearchStartBasicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.search.startBasic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSearchStartBasic<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSearchStartBasicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.search.startBasic.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpacesSearchStartBasicQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSpacesSearchStartDetailedQueryKey(
  options: Parameters<typeof client.spaces.search.startDetailed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/search/startDetailed', keyArgs] as const
}

export function getSpacesSearchStartDetailedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.spaces.search.startDetailed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSearchStartDetailedQueryKey>
  >({
    queryKey: getSpacesSearchStartDetailedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.search.startDetailed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSearchStartDetailed<
  TData = Extract<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSearchStartDetailedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spaces.search.startDetailed.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpacesSearchStartDetailedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutSpacesTopicTopicIdUpdateTagsMutationKey() {
  return ['spaces', '/spaces/topic/{topicId}/updateTags', 'PUT'] as const
}

export function getPutSpacesTopicTopicIdUpdateTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.topic>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesTopicTopicIdUpdateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.topic(params).updateTags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesTopicTopicIdUpdateTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.topic>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesTopicTopicIdUpdateTagsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesUnflagItemIdMutationKey() {
  return ['spaces', '/spaces/unflag/{itemId}', 'PUT'] as const
}

export function getPutSpacesUnflagItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.unflag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesUnflagItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.unflag(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesUnflagItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.unflag>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesUnflagItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesUnlikeItemIdMutationKey() {
  return ['spaces', '/spaces/unlike/{itemId}', 'PUT'] as const
}

export function getPutSpacesUnlikeItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces.unlike>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesUnlikeItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.unlike(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesUnlikeItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces.unlike>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesUnlikeItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'PUT'] as const
}

export function getPutSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'DELETE'] as const
}

export function getDeleteSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesIdJoinMutationKey() {
  return ['spaces', '/spaces/{id}/join', 'POST'] as const
}

export function getPostSpacesIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdJoinMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesIdLabelsAssignMutationKey() {
  return ['spaces', '/spaces/{id}/labels/assign', 'POST'] as const
}

export function getPostSpacesIdLabelsAssignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdLabelsAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).labels.assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesIdLabelsAssign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdLabelsAssignMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSpacesIdLabelsUnassignMutationKey() {
  return ['spaces', '/spaces/{id}/labels/unassign', 'DELETE'] as const
}

export function getDeleteSpacesIdLabelsUnassignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdLabelsUnassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).labels.unassign.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSpacesIdLabelsUnassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdLabelsUnassignMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesIdLeaveMutationKey() {
  return ['spaces', '/spaces/{id}/leave', 'POST'] as const
}

export function getPostSpacesIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdLeaveMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesIdParticipantMutationKey() {
  return ['spaces', '/spaces/{id}/participant', 'POST'] as const
}

export function getPostSpacesIdParticipantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).participant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesIdParticipant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdParticipantMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesIdParticipantRemoveMutationKey() {
  return ['spaces', '/spaces/{id}/participant/remove', 'POST'] as const
}

export function getPostSpacesIdParticipantRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdParticipantRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).participant.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesIdParticipantRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdParticipantRemoveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesIdParticipantsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/participants', params, keyArgs] as const
}

export function getSpacesIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdParticipantsQueryKey>
  >({
    queryKey: getSpacesIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .participants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSpacesIdParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSpacesIdParticipantsPendingQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/participants/pending', params, keyArgs] as const
}

export function getSpacesIdParticipantsPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdParticipantsPendingQueryKey>
  >({
    queryKey: getSpacesIdParticipantsPendingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .participants.pending.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesIdParticipantsPending<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesIdParticipantsPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdParticipantsPendingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSpacesIdPinnedTopicsQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/pinnedTopics', params] as const
}

export function getSpacesIdPinnedTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['pinnedTopics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPinnedTopicsQueryKey>
  >({
    queryKey: getSpacesIdPinnedTopicsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .pinnedTopics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesIdPinnedTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesIdPinnedTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['pinnedTopics']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPinnedTopicsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSpacesIdSearchParticipantsToAddQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/searchParticipantsToAdd', params, keyArgs] as const
}

export function getSpacesIdSearchParticipantsToAddQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdSearchParticipantsToAddQueryKey>
  >({
    queryKey: getSpacesIdSearchParticipantsToAddQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .searchParticipantsToAdd.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesIdSearchParticipantsToAdd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesIdSearchParticipantsToAddQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSpacesIdSearchParticipantsToAddQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSpacesIdSearchSpaceParticipantsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/searchSpaceParticipants', params, keyArgs] as const
}

export function getSpacesIdSearchSpaceParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdSearchSpaceParticipantsQueryKey>
  >({
    queryKey: getSpacesIdSearchSpaceParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .searchSpaceParticipants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesIdSearchSpaceParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesIdSearchSpaceParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSpacesIdSearchSpaceParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutSpacesIdUpdateTimestampMutationKey() {
  return ['spaces', '/spaces/{id}/updateTimestamp', 'PUT'] as const
}

export function getPutSpacesIdUpdateTimestampMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesIdUpdateTimestampMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).updateTimestamp.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesIdUpdateTimestamp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesIdUpdateTimestampMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesSpaceIdParticipantMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant', 'PUT'] as const
}

export function getPutSpacesSpaceIdParticipantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).participant.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesSpaceIdParticipant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesSpaceIdParticipantMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesSpaceIdParticipantImportIndexQueryKey(
  params: Parameters<typeof client.spaces>[0],
) {
  return ['spaces', '/spaces/{spaceId}/participant/import/', params] as const
}

export function getSpacesSpaceIdParticipantImportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['participant']['import']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdParticipantImportIndexQueryKey>
  >({
    queryKey: getSpacesSpaceIdParticipantImportIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .participant.import.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSpaceIdParticipantImportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSpaceIdParticipantImportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['participant']['import']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdParticipantImportIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostSpacesSpaceIdParticipantRequestMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant/request', 'POST'] as const
}

export function getPostSpacesSpaceIdParticipantRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdParticipantRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).participant.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesSpaceIdParticipantRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.spaces>['participant']['request']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdParticipantRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesSpaceIdParticipantParticipantIdDenyMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant/{participantId}/deny', 'POST'] as const
}

export function getPostSpacesSpaceIdParticipantParticipantIdDenyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['participant']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdParticipantParticipantIdDenyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(params)
        .participant(params2)
        .deny.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesSpaceIdParticipantParticipantIdDeny<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['participant']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdParticipantParticipantIdDenyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesSpaceIdParticipantParticipantIdGrantMutationKey() {
  return ['spaces', '/spaces/{spaceId}/participant/{participantId}/grant', 'POST'] as const
}

export function getPostSpacesSpaceIdParticipantParticipantIdGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['participant']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdParticipantParticipantIdGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(params)
        .participant(params2)
        .grant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesSpaceIdParticipantParticipantIdGrant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['participant']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdParticipantParticipantIdGrantMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpacesSpaceIdTopicMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic', 'POST'] as const
}

export function getPostSpacesSpaceIdTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).topic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesSpaceIdTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdTopicMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesSpaceIdTopicTopicIdQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdTopicTopicIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdTopicTopicIdQueryKey>
  >({
    queryKey: getSpacesSpaceIdTopicTopicIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .topic(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSpaceIdTopicTopicId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSpaceIdTopicTopicIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdTopicTopicIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutSpacesSpaceIdTopicTopicIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}', 'PUT'] as const
}

export function getPutSpacesSpaceIdTopicTopicIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdTopicTopicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).topic(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesSpaceIdTopicTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesSpaceIdTopicTopicIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesSpaceIdTopicTopicIdReplyQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdTopicTopicIdReplyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdTopicTopicIdReplyQueryKey>
  >({
    queryKey: getSpacesSpaceIdTopicTopicIdReplyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .topic(params2)
        .reply.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSpaceIdTopicTopicIdReply<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSpaceIdTopicTopicIdReplyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSpacesSpaceIdTopicTopicIdReplyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostSpacesSpaceIdTopicTopicIdReplyMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply', 'POST'] as const
}

export function getPostSpacesSpaceIdTopicTopicIdReplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdTopicTopicIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).topic(params2).reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpacesSpaceIdTopicTopicIdReply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdTopicTopicIdReplyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply/{replyId}', 'PUT'] as const
}

export function getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(params)
        .topic(params2)
        .reply(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesSpaceIdTopicTopicIdReplyReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesSpaceIdTopicTopicIdReplyReplyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpacesSpaceIdTopicsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topics', params, keyArgs] as const
}

export function getSpacesSpaceIdTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdTopicsQueryKey>
  >({
    queryKey: getSpacesSpaceIdTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .topics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpacesSpaceIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpacesSpaceIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSpacesSpaceIdTopicsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutSpacesSpaceIdWelcomeboxContentMutationKey() {
  return ['spaces', '/spaces/{spaceId}/welcomebox/{content}', 'PUT'] as const
}

export function getPutSpacesSpaceIdWelcomeboxContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['welcomebox']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesSpaceIdWelcomeboxContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).welcomebox(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesSpaceIdWelcomeboxContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['welcomebox']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesSpaceIdWelcomeboxContentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesTopicIdPinMutationKey() {
  return ['spaces', '/spaces/{topicId}/pin', 'PUT'] as const
}

export function getPutSpacesTopicIdPinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesTopicIdPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).pin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesTopicIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesTopicIdPinMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutSpacesTopicIdUnpinMutationKey() {
  return ['spaces', '/spaces/{topicId}/unpin', 'PUT'] as const
}

export function getPutSpacesTopicIdUnpinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpacesTopicIdUnpinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(params).unpin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpacesTopicIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpacesTopicIdUnpinMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTelephonyDeviceInfosQueryKey() {
  return ['telephony', '/telephony/deviceInfos'] as const
}

export function getTelephonyDeviceInfosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>['error'], null>,
>(options?: Parameters<typeof client.telephony.deviceInfos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTelephonyDeviceInfosQueryKey>
  >({
    queryKey: getTelephonyDeviceInfosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.telephony.deviceInfos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTelephonyDeviceInfos<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelephonyDeviceInfosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony.deviceInfos.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTelephonyDeviceInfosQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTelephonyTelephonyConversationIdQueryKey() {
  return ['telephony', '/telephony/telephonyConversationId'] as const
}

export function getTelephonyTelephonyConversationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.telephony.telephonyConversationId.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelephonyTelephonyConversationIdQueryKey>
  >({
    queryKey: getTelephonyTelephonyConversationIdQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.telephony.telephonyConversationId.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTelephonyTelephonyConversationId<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelephonyTelephonyConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony.telephonyConversationId.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTelephonyTelephonyConversationIdQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getTelephonyTelephonyConversationIdJournalQueryKey(
  params: Parameters<typeof client.telephony>[0],
  options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony', '/telephony/{telephonyConversationId}/journal', params, keyArgs] as const
}

export function getTelephonyTelephonyConversationIdJournalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony>[0],
  options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelephonyTelephonyConversationIdJournalQueryKey>
  >({
    queryKey: getTelephonyTelephonyConversationIdJournalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .telephony(params)
        .journal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTelephonyTelephonyConversationIdJournal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.telephony>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelephonyTelephonyConversationIdJournalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTelephonyTelephonyConversationIdJournalQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getUsersQueryKey(options: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersLabelsQueryKey() {
  return ['users', '/users/labels'] as const
}

export function getUsersLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.users.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersLabelsQueryKey>
  >({
    queryKey: getUsersLabelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersLabels<
  TData = Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.labels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostUsersLabelsMutationKey() {
  return ['users', '/users/labels', 'POST'] as const
}

export function getPostUsersLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.labels.post>[0]
      options?: Parameters<typeof client.users.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.labels.post>[0]
          options?: Parameters<typeof client.users.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersLabelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteUsersLabelsLabelIdMutationKey() {
  return ['users', '/users/labels/{labelId}', 'DELETE'] as const
}

export function getDeleteUsersLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users.labels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersLabelsLabelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersListQueryKey(options: Parameters<typeof client.users.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/list', keyArgs] as const
}

export function getUsersListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.list.get>>['error'], null>,
>(options: Parameters<typeof client.users.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersListQueryKey>
  >({
    queryKey: getUsersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersList<
  TData = Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.list.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.list.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersListQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersPresenceQueryKey(options: Parameters<typeof client.users.presence.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/presence', keyArgs] as const
}

export function getUsersPresenceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.get>>['error'], null>,
>(options: Parameters<typeof client.users.presence.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersPresenceQueryKey>
  >({
    queryKey: getUsersPresenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.presence.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersPresence<
  TData = Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.presence.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersPresenceQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutUsersPresenceMutationKey() {
  return ['users', '/users/presence', 'PUT'] as const
}

export function getPutUsersPresenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.presence.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.presence.put>[0]
      options?: Parameters<typeof client.users.presence.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersPresenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.presence.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.presence.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.presence.put>[0]
          options?: Parameters<typeof client.users.presence.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersPresenceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersProfileQueryKey() {
  return ['users', '/users/profile'] as const
}

export function getUsersProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.users.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersProfileQueryKey>
  >({
    queryKey: getUsersProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersProfile<
  TData = Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.profile.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersProfileQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutUsersProfileMutationKey() {
  return ['users', '/users/profile', 'PUT'] as const
}

export function getPutUsersProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.profile.put>[0]
      options?: Parameters<typeof client.users.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.profile.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.profile.put>[0]
          options?: Parameters<typeof client.users.profile.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersSupportinfoQueryKey() {
  return ['users', '/users/supportinfo'] as const
}

export function getUsersSupportinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.supportinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.supportinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.users.supportinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.supportinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSupportinfoQueryKey>
  >({
    queryKey: getUsersSupportinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.supportinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSupportinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.supportinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.supportinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.supportinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSupportinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.supportinfo.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersSupportinfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersEmailAddressGetUserByEmailQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{emailAddress}/getUserByEmail', params, keyArgs] as const
}

export function getUsersEmailAddressGetUserByEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersEmailAddressGetUserByEmailQueryKey>
  >({
    queryKey: getUsersEmailAddressGetUserByEmailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .getUserByEmail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersEmailAddressGetUserByEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersEmailAddressGetUserByEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersEmailAddressGetUserByEmailQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getUsersIdPresenceQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/presence', params] as const
}

export function getUsersIdPresenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdPresenceQueryKey>
  >({
    queryKey: getUsersIdPresenceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .presence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersIdPresence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdPresenceQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getWebhooksQueryKey() {
  return ['webhooks', '/webhooks'] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'DELETE'] as const
}

export function getDeleteWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.delete>[0]
      options?: Parameters<typeof client.webhooks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.delete>[0]
          options?: Parameters<typeof client.webhooks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostWebhooksIncomingCreateConversationIdMutationKey() {
  return ['webhooks', '/webhooks/incoming/create/{conversationId}', 'POST'] as const
}

export function getPostWebhooksIncomingCreateConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.incoming.create>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIncomingCreateConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.incoming.create(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhooksIncomingCreateConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks.incoming.create>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhooksIncomingCreateConversationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhooksIncomingUserUserIdQueryKey(
  params: Parameters<typeof client.webhooks.incoming.user>[0],
  options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/incoming/user/{userId}', params, keyArgs] as const
}

export function getWebhooksIncomingUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.incoming.user>[0],
  options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIncomingUserUserIdQueryKey>
  >({
    queryKey: getWebhooksIncomingUserUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.incoming
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooksIncomingUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webhooks.incoming.user>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIncomingUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebhooksIncomingUserUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostWebhooksIncomingWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/incoming/{webhookId}', 'POST'] as const
}

export function getPostWebhooksIncomingWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.incoming>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIncomingWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.incoming(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhooksIncomingWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks.incoming>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhooksIncomingWebhookIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteWebhooksIncomingWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/incoming/{webhookId}', 'DELETE'] as const
}

export function getDeleteWebhooksIncomingWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.incoming>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIncomingWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.incoming(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebhooksIncomingWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks.incoming>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksIncomingWebhookIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostWebhooksPresenceMutationKey() {
  return ['webhooks', '/webhooks/presence', 'POST'] as const
}

export function getPostWebhooksPresenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.presence.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.presence.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.presence.post>[0]
      options?: Parameters<typeof client.webhooks.presence.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksPresenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.presence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhooksPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.presence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.presence.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.presence.post>[0]
          options?: Parameters<typeof client.webhooks.presence.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhooksPresenceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutWebhooksPresenceIdMutationKey() {
  return ['webhooks', '/webhooks/presence/{id}', 'PUT'] as const
}

export function getPutWebhooksPresenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.presence>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksPresenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.presence(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebhooksPresenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks.presence>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebhooksPresenceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhooksIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{id}', params] as const
}

export function getWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdQueryKey>
  >({
    queryKey: getWebhooksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function getPutWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
