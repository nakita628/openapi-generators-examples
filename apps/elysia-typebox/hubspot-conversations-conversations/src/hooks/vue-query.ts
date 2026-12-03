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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['actors']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/actors/{actorId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609ActorsActorIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['actors']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609ActorsActorIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .actors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['actors']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.conversations.conversations)['2026-09']['actors']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609ActorsActorIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ActorsActorIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .actors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConversationsConversations202609ChannelAccountsQueryOptions(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
  >[0],
) {
  return {
    queryKey: getConversationsConversations202609ChannelAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09'][
        'channel-accounts'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['channel-accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609ChannelAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConversationsConversations202609ChannelAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09'][
          'channel-accounts'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/channel-accounts/{channelAccountId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609ChannelAccountsChannelAccountIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        ['channel-accounts'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['channel-accounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ChannelAccountsChannelAccountIdQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          ['channel-accounts'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConversationsConversations202609ChannelsQueryOptions(
  options?: Parameters<
    (typeof client.conversations.conversations)['2026-09']['channels']['get']
  >[0],
) {
  return {
    queryKey: getConversationsConversations202609ChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09'].channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609ChannelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConversationsConversations202609ChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09'].channels.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsConversations202609ChannelsChannelIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0]
  >,
) {
  return [
    'conversations',
    '/conversations/conversations/2026-09/channels/{channelId}',
    toValue(params),
  ] as const
}

export function getConversationsConversations202609ChannelsChannelIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['channels']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getConversationsConversations202609ChannelsChannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .channels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['channels']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.conversations.conversations)['2026-09']['channels']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.conversations.conversations)['2026-09']['channels']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609ChannelsChannelIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ChannelsChannelIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .channels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConversationsConversations202609InboxesQueryOptions(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>[0],
) {
  return {
    queryKey: getConversationsConversations202609InboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09'].inboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609InboxesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConversationsConversations202609InboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09'].inboxes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsConversations202609InboxesInboxIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/inboxes/{inboxId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609InboxesInboxIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609InboxesInboxIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .inboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['inboxes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.conversations.conversations)['2026-09']['inboxes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609InboxesInboxIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609InboxesInboxIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .inboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConversationsConversations202609ThreadsQueryOptions(
  options?: Parameters<(typeof client.conversations.conversations)['2026-09']['threads']['get']>[0],
) {
  return {
    queryKey: getConversationsConversations202609ThreadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09'].threads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609ThreadsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConversationsConversations202609ThreadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09'].threads.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsThreadIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609ThreadsThreadIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609ThreadsThreadIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversations202609ThreadsThreadIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ThreadsThreadIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
) {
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
        .threads(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations.conversations)['2026-09']['threads']
              >['delete']
            >[1]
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
) {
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
        .threads(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.conversations.conversations)['2026-09']['threads']
                >['patch']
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
) {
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
        .threads(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
) {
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
        .threads(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/conversations/2026-09/threads/{threadId}/messages',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609ThreadsThreadIdMessagesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609ThreadsThreadIdMessagesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getConversationsConversations202609ThreadsThreadIdMessagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ThreadsThreadIdMessagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
) {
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
        .threads(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(toValue(params))
        .messages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ThreadsThreadIdMessagesMessageIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(toValue(params))
          .messages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >['original-content']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.conversations['2026-09']
        .threads(toValue(params))
        .messages(toValue(params2))
        ['original-content'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations.conversations)['2026-09']['threads']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations.conversations)['2026-09']['threads']>['messages']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.conversations['2026-09']
          .threads(toValue(params))
          .messages(toValue(params2))
          ['original-content'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
