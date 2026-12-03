import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getPostConversationsConversations202609ActorsBatchReadKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/actors/batch/read',
    'POST',
  ] as const
}

export function usePostConversationsConversations202609ActorsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConversations202609ActorsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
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
              (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.conversations[
          '2026-09'
        ].actors.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConversations202609ActorsActorIdKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['actors']>[0],
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/actors/{actorId}',
    params,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ActorsActorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['actors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ActorsActorIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .actors(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ActorsActorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['actors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ActorsActorIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .actors(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ChannelAccountsKey(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/channel-accounts',
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ChannelAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09']['channel-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ChannelAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09']['channel-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ChannelAccountsChannelAccountIdKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/channel-accounts/{channelAccountId}',
    params,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ChannelAccountsChannelAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['channel-accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelAccountsChannelAccountIdKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['channel-accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          ['channel-accounts'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ChannelAccountsChannelAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['channel-accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelAccountsChannelAccountIdKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['channel-accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          ['channel-accounts'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ChannelsKey(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversations/2026-09/channels', keyArgs] as const
}

export function useGetConversationsConversations202609Channels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09'].channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609Channels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09'].channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ChannelsChannelIdKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0],
) {
  return [
    'conversations',
    '/conversations/conversations/2026-09/channels/{channelId}',
    params,
  ] as const
}

export function useGetConversationsConversations202609ChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .channels(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .channels(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609InboxesKey(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversations/2026-09/inboxes', keyArgs] as const
}

export function useGetConversationsConversations202609Inboxes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609InboxesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09'].inboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609Inboxes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609InboxesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09'].inboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609InboxesInboxIdKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']>[0],
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/inboxes/{inboxId}',
    params,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609InboxesInboxId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609InboxesInboxIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .inboxes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609InboxesInboxId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609InboxesInboxIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .inboxes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ThreadsKey(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversations/2026-09/threads', keyArgs] as const
}

export function useGetConversationsConversations202609Threads<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09'].threads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609Threads<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations.conversations['2026-09'].threads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ThreadsThreadIdKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}',
    params,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConversationsConversations202609ThreadsThreadIdKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}',
    'DELETE',
  ] as const
}

export function useDeleteConversationsConversations202609ThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConversations202609ThreadsThreadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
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
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConversationsConversations202609ThreadsThreadIdKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}',
    'PATCH',
  ] as const
}

export function usePatchConversationsConversations202609ThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchConversationsConversations202609ThreadsThreadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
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
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConversationsConversations202609ThreadsThreadIdAssigneeKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/assignee',
    'PUT',
  ] as const
}

export function usePutConversationsConversations202609ThreadsThreadIdAssignee<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['assignee']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['assignee']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsConversations202609ThreadsThreadIdAssigneeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['assignee']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['put']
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
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['assignee']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['assignee']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .assignee.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsConversations202609ThreadsThreadIdAssigneeKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/assignee',
    'DELETE',
  ] as const
}

export function useDeleteConversationsConversations202609ThreadsThreadIdAssignee<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['assignee']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['assignee']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsConversations202609ThreadsThreadIdAssigneeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['assignee']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['assignee']['delete']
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
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['assignee']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['assignee']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .assignee.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConversations202609ThreadsThreadIdMessagesKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/messages',
    params,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ThreadsThreadIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.conversations.conversations)['2026-09']['threads']
      >['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ThreadsThreadIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.conversations.conversations)['2026-09']['threads']
      >['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsConversations202609ThreadsThreadIdMessagesKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/messages',
    'POST',
  ] as const
}

export function usePostConversationsConversations202609ThreadsThreadIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['messages']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsConversations202609ThreadsThreadIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['threads']
            >['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.conversations.conversations)['2026-09']['threads']
          >['messages']['post']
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
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/messages/{messageId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ThreadsThreadIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ThreadsThreadIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >['original-content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/messages/{messageId}/original-content',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['original-content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['original-content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['original-content']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['original-content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages(params2)
          ['original-content'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['original-content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['original-content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['original-content']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['messages']
            >['original-content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(params)
          .messages(params2)
          ['original-content'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
