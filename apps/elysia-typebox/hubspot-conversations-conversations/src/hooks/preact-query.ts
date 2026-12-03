import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getPostConversationsConversations202609ActorsBatchReadMutationKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/actors/batch/read',
    'POST',
  ] as const
}

export function getPostConversationsConversations202609ActorsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversations202609ActorsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.conversations[
        '2026-09'
      ].actors.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.conversations.conversations)['2026-09']['actors']['batch']['read']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversations202609ActorsBatchReadMutationOptions<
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

export function getConversationsConversations202609ActorsActorIdQueryKey(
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

export function getConversationsConversations202609ActorsActorIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ActorsActorIdQueryKey>
  >({
    queryKey: getConversationsConversations202609ActorsActorIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .actors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ActorsActorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ActorsActorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ActorsActorIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ActorsActorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ActorsActorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ActorsActorIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ChannelAccountsQueryKey(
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

export function getConversationsConversations202609ChannelAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ChannelAccountsQueryKey>
  >({
    queryKey: getConversationsConversations202609ChannelAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09'][
        'channel-accounts'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ChannelAccounts<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ChannelAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ChannelAccountsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ChannelAccounts<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ChannelAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ChannelAccountsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey(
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

export function getConversationsConversations202609ChannelAccountsChannelAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey>
  >({
    queryKey: getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        ['channel-accounts'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ChannelAccountsChannelAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ChannelAccountsChannelAccountIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ChannelAccountsChannelAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['channel-accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ChannelAccountsChannelAccountIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ChannelsQueryKey(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversations/2026-09/channels', keyArgs] as const
}

export function getConversationsConversations202609ChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ChannelsQueryKey>
  >({
    queryKey: getConversationsConversations202609ChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09'].channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609Channels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609Channels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ChannelsChannelIdQueryKey(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0],
) {
  return [
    'conversations',
    '/conversations/conversations/2026-09/channels/{channelId}',
    params,
  ] as const
}

export function getConversationsConversations202609ChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ChannelsChannelIdQueryKey>
  >({
    queryKey: getConversationsConversations202609ChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ChannelsChannelId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ChannelsChannelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ChannelsChannelId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ChannelsChannelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609InboxesQueryKey(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversations/2026-09/inboxes', keyArgs] as const
}

export function getConversationsConversations202609InboxesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609InboxesQueryKey>
  >({
    queryKey: getConversationsConversations202609InboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09'].inboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609Inboxes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609InboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['inboxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609InboxesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609Inboxes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609InboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['inboxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609InboxesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609InboxesInboxIdQueryKey(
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

export function getConversationsConversations202609InboxesInboxIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609InboxesInboxIdQueryKey>
  >({
    queryKey: getConversationsConversations202609InboxesInboxIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .inboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609InboxesInboxId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609InboxesInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609InboxesInboxIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609InboxesInboxId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609InboxesInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609InboxesInboxIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsQueryKey(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/conversations/2026-09/threads', keyArgs] as const
}

export function getConversationsConversations202609ThreadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ThreadsQueryKey>
  >({
    queryKey: getConversationsConversations202609ThreadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09'].threads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609Threads<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['threads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ThreadsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609Threads<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.conversations.conversations)['2026-09']['threads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ThreadsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsThreadIdQueryKey(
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

export function getConversationsConversations202609ThreadsThreadIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ThreadsThreadIdQueryKey>
  >({
    queryKey: getConversationsConversations202609ThreadsThreadIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ThreadsThreadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ThreadsThreadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteConversationsConversations202609ThreadsThreadIdMutationKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}',
    'DELETE',
  ] as const
}

export function getDeleteConversationsConversations202609ThreadsThreadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConversations202609ThreadsThreadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversationsConversations202609ThreadsThreadIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchConversationsConversations202609ThreadsThreadIdMutationKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}',
    'PATCH',
  ] as const
}

export function getPatchConversationsConversations202609ThreadsThreadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConversationsConversations202609ThreadsThreadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConversationsConversations202609ThreadsThreadIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConversationsConversations202609ThreadsThreadIdAssigneeMutationKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/assignee',
    'PUT',
  ] as const
}

export function getPutConversationsConversations202609ThreadsThreadIdAssigneeMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversations202609ThreadsThreadIdAssigneeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .assignee.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutConversationsConversations202609ThreadsThreadIdAssigneeMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConversationsConversations202609ThreadsThreadIdAssigneeMutationKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/assignee',
    'DELETE',
  ] as const
}

export function getDeleteConversationsConversations202609ThreadsThreadIdAssigneeMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConversations202609ThreadsThreadIdAssigneeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .assignee.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteConversationsConversations202609ThreadsThreadIdAssigneeMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsThreadIdMessagesQueryKey(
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

export function getConversationsConversations202609ThreadsThreadIdMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ThreadsThreadIdMessagesQueryKey>
  >({
    queryKey: getConversationsConversations202609ThreadsThreadIdMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ThreadsThreadIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ThreadsThreadIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.conversations.conversations)['2026-09']['threads']
      >['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdMessagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ThreadsThreadIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations.conversations)['2026-09']['threads']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getConversationsConversations202609ThreadsThreadIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.conversations.conversations)['2026-09']['threads']
      >['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdMessagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsConversations202609ThreadsThreadIdMessagesMutationKey() {
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/messages',
    'POST',
  ] as const
}

export function getPostConversationsConversations202609ThreadsThreadIdMessagesMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversations202609ThreadsThreadIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostConversationsConversations202609ThreadsThreadIdMessagesMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey(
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

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey>
  >({
    queryKey: getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .messages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ThreadsThreadIdMessagesMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ThreadsThreadIdMessagesMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey(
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

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['original-content']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >['original-content']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey
    >
  >({
    queryKey:
      getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(params)
        .messages(params2)
        ['original-content'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['original-content']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['original-content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
        >['original-content']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
      >['original-content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
