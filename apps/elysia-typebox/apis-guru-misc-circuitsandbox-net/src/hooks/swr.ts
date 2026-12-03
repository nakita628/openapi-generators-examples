import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetConversationsKey(options?: Parameters<typeof client.conversations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations', keyArgs] as const
}

export function useGetConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsByIdsKey(
  options: Parameters<typeof client.conversations.byIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/byIds', keyArgs] as const
}

export function useGetConversationsByIds<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.byIds.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.byIds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.byIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsByIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.conversations.byIds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.byIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsByIds<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.byIds.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.byIds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.byIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsByIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.conversations.byIds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.byIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsCommunityKey(
  options?: Parameters<typeof client.conversations.community.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/community', keyArgs] as const
}

export function useGetConversationsCommunity<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.community.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.community.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCommunityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.conversations.community.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.community.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsCommunity<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.community.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.community.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCommunityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.conversations.community.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.community.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsCommunityKey() {
  return ['conversations', '/conversations/community', 'POST'] as const
}

export function usePostConversationsCommunity<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.community.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.community.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.community.post>[0]
      options?: Parameters<typeof client.conversations.community.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCommunityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.community.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.community.post>[0]
        options?: Parameters<typeof client.conversations.community.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.community.post>[0]
            options?: Parameters<typeof client.conversations.community.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.community.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConversationsCommunityConvIdKey() {
  return ['conversations', '/conversations/community/{convId}', 'PUT'] as const
}

export function usePutConversationsCommunityConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.community>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsCommunityConvIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.community>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations.community>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.community>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .community(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsCommunityConvIdJoinKey() {
  return ['conversations', '/conversations/community/{convId}/join', 'POST'] as const
}

export function usePostConversationsCommunityConvIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.community>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCommunityConvIdJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.community>['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations.community>['join']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.community>['join']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .community(params)
          .join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsCommunityConvIdParticipantsKey() {
  return ['conversations', '/conversations/community/{convId}/participants', 'POST'] as const
}

export function usePostConversationsCommunityConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.community>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCommunityConvIdParticipantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conversations.community>['participants']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['post']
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
              ReturnType<typeof client.conversations.community>['participants']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.community>['participants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .community(params)
          .participants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsCommunityConvIdParticipantsKey() {
  return ['conversations', '/conversations/community/{convId}/participants', 'DELETE'] as const
}

export function useDeleteConversationsCommunityConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.community>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsCommunityConvIdParticipantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conversations.community>['participants']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.conversations.community>['participants']['delete']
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
              ReturnType<typeof client.conversations.community>['participants']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.conversations.community>['participants']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .community(params)
          .participants.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConversationdetailsKey(
  options: Parameters<typeof client.conversations.conversationdetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversationdetails', keyArgs] as const
}

export function useGetConversationsConversationdetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.conversationdetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversationdetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversationdetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversationdetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.conversationdetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversationdetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.conversations.conversationdetails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversationdetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsDirectKey(
  options: Parameters<typeof client.conversations.direct.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/direct', keyArgs] as const
}

export function useGetConversationsDirect<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.direct.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.direct.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsDirectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.conversations.direct.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.direct.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsDirect<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.direct.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.direct.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsDirectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.conversations.direct.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.direct.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsDirectKey() {
  return ['conversations', '/conversations/direct', 'POST'] as const
}

export function usePostConversationsDirect<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.direct.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.direct.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.direct.post>[0]
      options?: Parameters<typeof client.conversations.direct.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsDirectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.direct.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.direct.post>[0]
        options?: Parameters<typeof client.conversations.direct.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.direct.post>[0]
            options?: Parameters<typeof client.conversations.direct.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.direct.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsFavoriteKey() {
  return ['conversations', '/conversations/favorite'] as const
}

export function useGetConversationsFavorite<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.favorite.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.favorite.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.favorite.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsFavoriteKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.conversations.favorite.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.favorite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsFavorite<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.favorite.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.favorite.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.favorite.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsFavoriteKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.conversations.favorite.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.favorite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsGroupKey() {
  return ['conversations', '/conversations/group', 'POST'] as const
}

export function usePostConversationsGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.group.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.group.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.group.post>[0]
      options?: Parameters<typeof client.conversations.group.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.conversations.group.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.group.post>[0]
        options?: Parameters<typeof client.conversations.group.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.group.post>[0]
            options?: Parameters<typeof client.conversations.group.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.group.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConversationsGroupConvIdKey() {
  return ['conversations', '/conversations/group/{convId}', 'PUT'] as const
}

export function usePutConversationsGroupConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsGroupConvIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.group>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations.group>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.group>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.group(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsGroupConvIdParticipantsKey() {
  return ['conversations', '/conversations/group/{convId}/participants', 'POST'] as const
}

export function usePostConversationsGroupConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.conversations.group>['participants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsGroupConvIdParticipantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.group>['participants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.group>['participants']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.conversations.group>['participants']['post']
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
              ReturnType<typeof client.conversations.group>['participants']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.group>['participants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .group(params)
          .participants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsGroupConvIdParticipantsKey() {
  return ['conversations', '/conversations/group/{convId}/participants', 'DELETE'] as const
}

export function useDeleteConversationsGroupConvIdParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.conversations.group>['participants']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.conversations.group>['participants']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsGroupConvIdParticipantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conversations.group>['participants']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.conversations.group>['participants']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.conversations.group>['participants']['delete']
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
              ReturnType<typeof client.conversations.group>['participants']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.conversations.group>['participants']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .group(params)
          .participants.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsLabelLabelIdKey(
  params: Parameters<typeof client.conversations.label>[0],
  options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/label/{labelId}', params, keyArgs] as const
}

export function useGetConversationsLabelLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.label>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsLabelLabelIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.label(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsLabelLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.label>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.label>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsLabelLabelIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.label>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.label(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsMessagesFlagKey() {
  return ['conversations', '/conversations/messages/flag'] as const
}

export function useGetConversationsMessagesFlag<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.messages.flag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMessagesFlagKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.messages.flag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsMessagesFlag<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.messages.flag.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conversations.messages.flag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMessagesFlagKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.conversations.messages.flag.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.messages.flag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsMessagesItemIdKey(
  params: Parameters<typeof client.conversations.messages>[0],
) {
  return ['conversations', '/conversations/messages/{itemId}', params] as const
}

export function useGetConversationsMessagesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMessagesItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsMessagesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMessagesItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsModerateConvIdKey() {
  return ['conversations', '/conversations/moderate/{convId}', 'POST'] as const
}

export function usePostConversationsModerateConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.moderate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsModerateConvIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.moderate>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.moderate>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .moderate(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsResolveinvitetokenKey(
  options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/resolveinvitetoken', keyArgs] as const
}

export function useGetConversationsResolveinvitetoken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsResolveinvitetokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.resolveinvitetoken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsResolveinvitetoken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.resolveinvitetoken.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsResolveinvitetokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.conversations.resolveinvitetoken.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.resolveinvitetoken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsSearchKey(
  options: Parameters<typeof client.conversations.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/search', keyArgs] as const
}

export function useGetConversationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.conversations.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.conversations.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.conversations.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsUnmoderateConvIdKey() {
  return ['conversations', '/conversations/unmoderate/{convId}', 'POST'] as const
}

export function usePostConversationsUnmoderateConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.unmoderate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsUnmoderateConvIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.unmoderate>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.unmoderate>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .unmoderate(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConvIdKey(params: Parameters<typeof client.conversations>[0]) {
  return ['conversations', '/conversations/{convId}', params] as const
}

export function useGetConversationsConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsConvIdArchiveKey() {
  return ['conversations', '/conversations/{convId}/archive', 'POST'] as const
}

export function usePostConversationsConvIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdArchiveKey() {
  return ['conversations', '/conversations/{convId}/archive', 'DELETE'] as const
}

export function useDeleteConversationsConvIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['archive']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .archive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConvIdConversationdetailsKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{convId}/conversationdetails', params] as const
}

export function useGetConversationsConvIdConversationdetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['conversationdetails']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdConversationdetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .conversations(params)
          .conversationdetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConvIdConversationdetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['conversationdetails']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdConversationdetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['conversationdetails']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .conversations(params)
          .conversationdetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsConvIdFavoriteKey() {
  return ['conversations', '/conversations/{convId}/favorite', 'POST'] as const
}

export function usePostConversationsConvIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['favorite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .favorite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdFavoriteKey() {
  return ['conversations', '/conversations/{convId}/favorite', 'DELETE'] as const
}

export function useDeleteConversationsConvIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['favorite']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['favorite']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .favorite.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConvIdItemsKey(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{convId}/items', params, keyArgs] as const
}

export function useGetConversationsConvIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConvIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsConvIdLabelKey() {
  return ['conversations', '/conversations/{convId}/label', 'POST'] as const
}

export function usePostConversationsConvIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['label']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations>['label']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['label']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations(params).label.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdLabelLabelIdKey() {
  return ['conversations', '/conversations/{convId}/label/{labelId}', 'DELETE'] as const
}

export function useDeleteConversationsConvIdLabelLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['label']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdLabelLabelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['label']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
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
              ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['label']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .label(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsConvIdMessagesKey() {
  return ['conversations', '/conversations/{convId}/messages', 'POST'] as const
}

export function usePostConversationsConvIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConvIdMessagesFlagKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{convId}/messages/flag', params] as const
}

export function useGetConversationsConvIdMessagesFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['flag']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdMessagesFlagKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).messages.flag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConvIdMessagesFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['flag']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdMessagesFlagKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['flag']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).messages.flag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConversationsConvIdMessagesItemIdKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'PUT'] as const
}

export function usePutConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsConvIdMessagesItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsConvIdMessagesItemIdKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'POST'] as const
}

export function usePostConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdMessagesItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.conversations>['messages']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdMessagesItemIdKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}', 'DELETE'] as const
}

export function useDeleteConversationsConvIdMessagesItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdMessagesItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsConvIdMessagesItemIdFlagKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/flag', 'POST'] as const
}

export function usePostConversationsConvIdMessagesItemIdFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdMessagesItemIdFlagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .flag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdMessagesItemIdFlagKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/flag', 'DELETE'] as const
}

export function useDeleteConversationsConvIdMessagesItemIdFlag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdMessagesItemIdFlagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['flag']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .flag.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsConvIdMessagesItemIdLikeKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/like', 'POST'] as const
}

export function usePostConversationsConvIdMessagesItemIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdMessagesItemIdLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .like.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdMessagesItemIdLikeKey() {
  return ['conversations', '/conversations/{convId}/messages/{itemId}/like', 'DELETE'] as const
}

export function useDeleteConversationsConvIdMessagesItemIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdMessagesItemIdLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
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
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['messages']>['like']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .messages(params2)
          .like.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsConvIdModeratorsKey() {
  return ['conversations', '/conversations/{convId}/moderators', 'POST'] as const
}

export function usePostConversationsConvIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['moderators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .moderators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdModeratorsKey() {
  return ['conversations', '/conversations/{convId}/moderators', 'DELETE'] as const
}

export function useDeleteConversationsConvIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['moderators']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['moderators']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .moderators.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConvIdParticipantsKey(
  params: Parameters<typeof client.conversations>[0],
  options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{convId}/participants', params, keyArgs] as const
}

export function useGetConversationsConvIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConvIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.conversations>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConvIdPinsKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{convId}/pins', params] as const
}

export function useGetConversationsConvIdPins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['pins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdPinsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConvIdPins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations>['pins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConvIdPinsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations(params).pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsConvIdPinsItemIdKey() {
  return ['conversations', '/conversations/{convId}/pins/{itemId}', 'POST'] as const
}

export function usePostConversationsConvIdPinsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['pins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConvIdPinsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['post']>[1]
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
              ReturnType<ReturnType<typeof client.conversations>['pins']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['pins']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .pins(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConvIdPinsItemIdKey() {
  return ['conversations', '/conversations/{convId}/pins/{itemId}', 'DELETE'] as const
}

export function useDeleteConversationsConvIdPinsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['pins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConvIdPinsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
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
              ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['pins']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conversations(params)
          .pins(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRtcSessionsKey() {
  return ['rtc', '/rtc/sessions'] as const
}

export function useGetRtcSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.rtc.sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rtc.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRtcSessionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rtc.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRtcSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.rtc.sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rtc.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRtcSessionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rtc.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rtc.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesKey(options?: Parameters<typeof client.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces', keyArgs] as const
}

export function useGetSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesCreateKey() {
  return ['spaces', '/spaces/create', 'POST'] as const
}

export function usePostSpacesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.spaces.create.post>[0]
      options?: Parameters<typeof client.spaces.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.spaces.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.spaces.create.post>[0]
        options?: Parameters<typeof client.spaces.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.spaces.create.post>[0]
            options?: Parameters<typeof client.spaces.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesDirectoryKey(
  options: Parameters<typeof client.spaces.directory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/directory', keyArgs] as const
}

export function useGetSpacesDirectory<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.directory.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.directory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesDirectoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.directory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesDirectory<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.directory.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.directory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesDirectoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.directory.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.directory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesExistsNameKey(params: Parameters<typeof client.spaces.exists>[0]) {
  return ['spaces', '/spaces/exists/{name}', params] as const
}

export function useGetSpacesExistsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.exists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces.exists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesExistsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.exists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesExistsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.exists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces.exists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesExistsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.exists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.exists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSpacesFlagItemIdKey() {
  return ['spaces', '/spaces/flag/{itemId}', 'PUT'] as const
}

export function usePutSpacesFlagItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.flag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesFlagItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.flag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.flag>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.flag(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesFlaggedKey(options: Parameters<typeof client.spaces.flagged.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/flagged', keyArgs] as const
}

export function useGetSpacesFlagged<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.flagged.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.flagged.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesFlaggedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.flagged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesFlagged<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.flagged.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.flagged.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesFlaggedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.flagged.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.flagged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdsKey(options: Parameters<typeof client.spaces.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/ids', keyArgs] as const
}

export function useGetSpacesIds<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.ids.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIds<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.ids.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesItemItemIdKey() {
  return ['spaces', '/spaces/item/{itemId}', 'DELETE'] as const
}

export function useDeleteSpacesItemItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.item>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesItemItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.item>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.item>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.item(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesLikeItemIdKey() {
  return ['spaces', '/spaces/like/{itemId}', 'PUT'] as const
}

export function usePutSpacesLikeItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.like>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesLikeItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.like>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces.like>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.like>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.like(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesLikesItemIdKey(
  params: Parameters<typeof client.spaces.likes>[0],
  options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/likes/{itemId}', params, keyArgs] as const
}

export function useGetSpacesLikesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.likes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesLikesItemIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.likes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesLikesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.likes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces.likes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesLikesItemIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.likes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.likes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSpacesSearchAddRecentKey() {
  return ['spaces', '/spaces/search/add/recent', 'PUT'] as const
}

export function usePutSpacesSearchAddRecent<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.spaces.search.add.recent.put>[0]
      options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesSearchAddRecentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.spaces.search.add.recent.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.spaces.search.add.recent.put>[0]
        options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.spaces.search.add.recent.put>[0]
            options?: Parameters<typeof client.spaces.search.add.recent.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.search.add.recent.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesSearchCancelSearchIdKey() {
  return ['spaces', '/spaces/search/cancel/{searchId}', 'PUT'] as const
}

export function usePutSpacesSearchCancelSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.search.cancel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesSearchCancelSearchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.search.cancel>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.search.cancel>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.search.cancel(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSearchRecentKey() {
  return ['spaces', '/spaces/search/recent'] as const
}

export function useGetSpacesSearchRecent<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.recent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.search.recent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.search.recent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpacesSearchRecentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.search.recent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.search.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSearchRecent<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.recent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.search.recent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.search.recent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpacesSearchRecentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.search.recent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.search.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSearchStartBasicKey(
  options: Parameters<typeof client.spaces.search.startBasic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/search/startBasic', keyArgs] as const
}

export function useGetSpacesSearchStartBasic<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.search.startBasic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSearchStartBasicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.search.startBasic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSearchStartBasic<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.search.startBasic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSearchStartBasicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.spaces.search.startBasic.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.search.startBasic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSearchStartDetailedKey(
  options: Parameters<typeof client.spaces.search.startDetailed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/search/startDetailed', keyArgs] as const
}

export function useGetSpacesSearchStartDetailed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.search.startDetailed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSearchStartDetailedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.search.startDetailed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSearchStartDetailed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.spaces.search.startDetailed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSearchStartDetailedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.spaces.search.startDetailed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.search.startDetailed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSpacesTopicTopicIdUpdateTagsKey() {
  return ['spaces', '/spaces/topic/{topicId}/updateTags', 'PUT'] as const
}

export function usePutSpacesTopicTopicIdUpdateTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.topic>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesTopicTopicIdUpdateTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.topic>['updateTags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.topic>['updateTags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces
          .topic(params)
          .updateTags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesUnflagItemIdKey() {
  return ['spaces', '/spaces/unflag/{itemId}', 'PUT'] as const
}

export function usePutSpacesUnflagItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.unflag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesUnflagItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.unflag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.unflag>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.unflag(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesUnlikeItemIdKey() {
  return ['spaces', '/spaces/unlike/{itemId}', 'PUT'] as const
}

export function usePutSpacesUnlikeItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces.unlike>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesUnlikeItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces.unlike>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces.unlike>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.unlike(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesIdKey() {
  return ['spaces', '/spaces/{id}', 'PUT'] as const
}

export function usePutSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdKey() {
  return ['spaces', '/spaces/{id}', 'DELETE'] as const
}

export function useDeleteSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdJoinKey() {
  return ['spaces', '/spaces/{id}/join', 'POST'] as const
}

export function usePostSpacesIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['join']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdLabelsAssignKey() {
  return ['spaces', '/spaces/{id}/labels/assign', 'POST'] as const
}

export function usePostSpacesIdLabelsAssign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdLabelsAssignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['assign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['labels']['assign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .labels.assign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdLabelsUnassignKey() {
  return ['spaces', '/spaces/{id}/labels/unassign', 'DELETE'] as const
}

export function useDeleteSpacesIdLabelsUnassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdLabelsUnassignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['labels']['unassign']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['labels']['unassign']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .labels.unassign.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdLeaveKey() {
  return ['spaces', '/spaces/{id}/leave', 'POST'] as const
}

export function usePostSpacesIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['leave']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).leave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdParticipantKey() {
  return ['spaces', '/spaces/{id}/participant', 'POST'] as const
}

export function usePostSpacesIdParticipant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdParticipantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['participant']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).participant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdParticipantRemoveKey() {
  return ['spaces', '/spaces/{id}/participant/remove', 'POST'] as const
}

export function usePostSpacesIdParticipantRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdParticipantRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['remove']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['participant']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .participant.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdParticipantsKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/participants', params, keyArgs] as const
}

export function useGetSpacesIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdParticipantsPendingKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/participants/pending', params, keyArgs] as const
}

export function useGetSpacesIdParticipantsPending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdParticipantsPendingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).participants.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdParticipantsPending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['participants']['pending']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdParticipantsPendingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participants']['pending']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).participants.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdPinnedTopicsKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/pinnedTopics', params] as const
}

export function useGetSpacesIdPinnedTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['pinnedTopics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPinnedTopicsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).pinnedTopics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPinnedTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['pinnedTopics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPinnedTopicsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['pinnedTopics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).pinnedTopics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdSearchParticipantsToAddKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/searchParticipantsToAdd', params, keyArgs] as const
}

export function useGetSpacesIdSearchParticipantsToAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdSearchParticipantsToAddKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .searchParticipantsToAdd.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdSearchParticipantsToAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdSearchParticipantsToAddKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchParticipantsToAdd']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .searchParticipantsToAdd.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdSearchSpaceParticipantsKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/searchSpaceParticipants', params, keyArgs] as const
}

export function useGetSpacesIdSearchSpaceParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdSearchSpaceParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .searchSpaceParticipants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdSearchSpaceParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdSearchSpaceParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['searchSpaceParticipants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .searchSpaceParticipants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSpacesIdUpdateTimestampKey() {
  return ['spaces', '/spaces/{id}/updateTimestamp', 'PUT'] as const
}

export function usePutSpacesIdUpdateTimestamp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesIdUpdateTimestampKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['updateTimestamp']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['updateTimestamp']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .updateTimestamp.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesSpaceIdParticipantKey() {
  return ['spaces', '/spaces/{spaceId}/participant', 'PUT'] as const
}

export function usePutSpacesSpaceIdParticipant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesSpaceIdParticipantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['participant']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).participant.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdParticipantImportIndexKey(
  params: Parameters<typeof client.spaces>[0],
) {
  return ['spaces', '/spaces/{spaceId}/participant/import/', params] as const
}

export function useGetSpacesSpaceIdParticipantImportIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['participant']['import']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdParticipantImportIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).participant.import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdParticipantImportIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['participant']['import']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdParticipantImportIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).participant.import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdParticipantRequestKey() {
  return ['spaces', '/spaces/{spaceId}/participant/request', 'POST'] as const
}

export function usePostSpacesSpaceIdParticipantRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdParticipantRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['participant']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['participant']['request']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['participant']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .participant.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesSpaceIdParticipantParticipantIdDenyKey() {
  return ['spaces', '/spaces/{spaceId}/participant/{participantId}/deny', 'POST'] as const
}

export function usePostSpacesSpaceIdParticipantParticipantIdDeny<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['participant']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdParticipantParticipantIdDenyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['participant']>['deny']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .participant(params2)
          .deny.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesSpaceIdParticipantParticipantIdGrantKey() {
  return ['spaces', '/spaces/{spaceId}/participant/{participantId}/grant', 'POST'] as const
}

export function usePostSpacesSpaceIdParticipantParticipantIdGrant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['participant']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdParticipantParticipantIdGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['participant']>['grant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .participant(params2)
          .grant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesSpaceIdTopicKey() {
  return ['spaces', '/spaces/{spaceId}/topic', 'POST'] as const
}

export function usePostSpacesSpaceIdTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['topic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['topic']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).topic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdTopicTopicIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdTopicTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdTopicTopicIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).topic(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdTopicTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdTopicTopicIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).topic(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSpacesSpaceIdTopicTopicIdKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}', 'PUT'] as const
}

export function usePutSpacesSpaceIdTopicTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesSpaceIdTopicTopicIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .topic(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdTopicTopicIdReplyKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdTopicTopicIdReply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdTopicTopicIdReplyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).topic(params2).reply.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdTopicTopicIdReply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdTopicTopicIdReplyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).topic(params2).reply.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdTopicTopicIdReplyKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply', 'POST'] as const
}

export function usePostSpacesSpaceIdTopicTopicIdReply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdTopicTopicIdReplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .topic(params2)
          .reply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesSpaceIdTopicTopicIdReplyReplyIdKey() {
  return ['spaces', '/spaces/{spaceId}/topic/{topicId}/reply/{replyId}', 'PUT'] as const
}

export function usePutSpacesSpaceIdTopicTopicIdReplyReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['topic']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesSpaceIdTopicTopicIdReplyReplyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['topic']>['reply']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .topic(params2)
          .reply(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdTopicsKey(
  params: Parameters<typeof client.spaces>[0],
  options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/topics', params, keyArgs] as const
}

export function useGetSpacesSpaceIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdTopicsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.spaces>['topics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdTopicsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSpacesSpaceIdWelcomeboxContentKey() {
  return ['spaces', '/spaces/{spaceId}/welcomebox/{content}', 'PUT'] as const
}

export function usePutSpacesSpaceIdWelcomeboxContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['welcomebox']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesSpaceIdWelcomeboxContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['welcomebox']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .welcomebox(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesTopicIdPinKey() {
  return ['spaces', '/spaces/{topicId}/pin', 'PUT'] as const
}

export function usePutSpacesTopicIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesTopicIdPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['pin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['pin']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).pin.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSpacesTopicIdUnpinKey() {
  return ['spaces', '/spaces/{topicId}/unpin', 'PUT'] as const
}

export function usePutSpacesTopicIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSpacesTopicIdUnpinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['unpin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['unpin']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).unpin.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelephonyDeviceInfosKey() {
  return ['telephony', '/telephony/deviceInfos'] as const
}

export function useGetTelephonyDeviceInfos<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony.deviceInfos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyDeviceInfosKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony.deviceInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelephonyDeviceInfos<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony.deviceInfos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyDeviceInfosKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.telephony.deviceInfos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony.deviceInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTelephonyTelephonyConversationIdKey() {
  return ['telephony', '/telephony/telephonyConversationId'] as const
}

export function useGetTelephonyTelephonyConversationId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony.telephonyConversationId.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyTelephonyConversationIdKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony.telephonyConversationId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelephonyTelephonyConversationId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony.telephonyConversationId.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyTelephonyConversationIdKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.telephony.telephonyConversationId.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony.telephonyConversationId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTelephonyTelephonyConversationIdJournalKey(
  params: Parameters<typeof client.telephony>[0],
  options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony', '/telephony/{telephonyConversationId}/journal', params, keyArgs] as const
}

export function useGetTelephonyTelephonyConversationIdJournal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyTelephonyConversationIdJournalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony(params).journal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelephonyTelephonyConversationIdJournal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telephony>['journal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyTelephonyConversationIdJournalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony>['journal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony(params).journal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersKey(options: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersLabelsKey() {
  return ['users', '/users/labels'] as const
}

export function useGetUsersLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersLabelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersLabelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersLabelsKey() {
  return ['users', '/users/labels', 'POST'] as const
}

export function usePostUsersLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.users.labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.labels.post>[0]
      options?: Parameters<typeof client.users.labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.labels.post>[0]
        options?: Parameters<typeof client.users.labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.labels.post>[0]
            options?: Parameters<typeof client.users.labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersLabelsLabelIdKey() {
  return ['users', '/users/labels/{labelId}', 'DELETE'] as const
}

export function useDeleteUsersLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersLabelsLabelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.labels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.labels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersListKey(options: Parameters<typeof client.users.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/list', keyArgs] as const
}

export function useGetUsersList<
  TError = Exclude<Awaited<ReturnType<typeof client.users.list.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersList<
  TError = Exclude<Awaited<ReturnType<typeof client.users.list.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersPresenceKey(options: Parameters<typeof client.users.presence.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/presence', keyArgs] as const
}

export function useGetUsersPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.presence.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersPresenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.presence.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersPresenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.presence.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersPresenceKey() {
  return ['users', '/users/presence', 'PUT'] as const
}

export function usePutUsersPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.presence.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.presence.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.presence.put>[0]
      options?: Parameters<typeof client.users.presence.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersPresenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.presence.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.presence.put>[0]
        options?: Parameters<typeof client.users.presence.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.presence.put>[0]
            options?: Parameters<typeof client.users.presence.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.presence.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersProfileKey() {
  return ['users', '/users/profile'] as const
}

export function useGetUsersProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersProfileKey() {
  return ['users', '/users/profile', 'PUT'] as const
}

export function usePutUsersProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.users.profile.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.profile.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.profile.put>[0]
      options?: Parameters<typeof client.users.profile.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.profile.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.profile.put>[0]
        options?: Parameters<typeof client.users.profile.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.profile.put>[0]
            options?: Parameters<typeof client.users.profile.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.profile.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersSupportinfoKey() {
  return ['users', '/users/supportinfo'] as const
}

export function useGetUsersSupportinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.users.supportinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.supportinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.supportinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersSupportinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.supportinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.supportinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersSupportinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.users.supportinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.supportinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.supportinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersSupportinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.supportinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.supportinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersEmailAddressGetUserByEmailKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{emailAddress}/getUserByEmail', params, keyArgs] as const
}

export function useGetUsersEmailAddressGetUserByEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersEmailAddressGetUserByEmailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).getUserByEmail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersEmailAddressGetUserByEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['getUserByEmail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersEmailAddressGetUserByEmailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['getUserByEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).getUserByEmail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function useGetUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdPresenceKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/presence', params] as const
}

export function useGetUsersIdPresence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdPresenceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdPresence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdPresenceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksKey() {
  return ['webhooks', '/webhooks'] as const
}

export function useGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.post>[0]
        options?: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksKey() {
  return ['webhooks', '/webhooks', 'DELETE'] as const
}

export function useDeleteWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.webhooks.delete>[0]
      options?: Parameters<typeof client.webhooks.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.webhooks.delete>[0]
        options?: Parameters<typeof client.webhooks.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.webhooks.delete>[0]
            options?: Parameters<typeof client.webhooks.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksIncomingCreateConversationIdKey() {
  return ['webhooks', '/webhooks/incoming/create/{conversationId}', 'POST'] as const
}

export function usePostWebhooksIncomingCreateConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.incoming.create>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksIncomingCreateConversationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.create>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.incoming.create>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.incoming
          .create(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksIncomingUserUserIdKey(
  params: Parameters<typeof client.webhooks.incoming.user>[0],
  options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/incoming/user/{userId}', params, keyArgs] as const
}

export function useGetWebhooksIncomingUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.incoming.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksIncomingUserUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.incoming.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksIncomingUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.incoming.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks.incoming.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksIncomingUserUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.incoming.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksIncomingWebhookIdKey() {
  return ['webhooks', '/webhooks/incoming/{webhookId}', 'POST'] as const
}

export function usePostWebhooksIncomingWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.incoming>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksIncomingWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.incoming>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.incoming(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksIncomingWebhookIdKey() {
  return ['webhooks', '/webhooks/incoming/{webhookId}', 'DELETE'] as const
}

export function useDeleteWebhooksIncomingWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.incoming>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksIncomingWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.incoming>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.incoming>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.incoming(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksPresenceKey() {
  return ['webhooks', '/webhooks/presence', 'POST'] as const
}

export function usePostWebhooksPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.presence.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.presence.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.presence.post>[0]
      options?: Parameters<typeof client.webhooks.presence.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksPresenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.presence.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.presence.post>[0]
        options?: Parameters<typeof client.webhooks.presence.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.presence.post>[0]
            options?: Parameters<typeof client.webhooks.presence.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.presence.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWebhooksPresenceIdKey() {
  return ['webhooks', '/webhooks/presence/{id}', 'PUT'] as const
}

export function usePutWebhooksPresenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.presence>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksPresenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.presence>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks.presence>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.presence(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksIdKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{id}', params] as const
}

export function useGetWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function usePutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
