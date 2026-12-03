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

export function getChannelsKey() {
  return ['channels'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getPushKey() {
  return ['push'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getTimeKey() {
  return ['time'] as const
}

export function getChannelsQueryKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChannelsChannelIdQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{channel_id}', params] as const
}

export function getChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdQueryKey>
  >({
    queryKey: getChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsChannelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsChannelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChannelsChannelIdMessagesQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/messages', params, keyArgs] as const
}

export function getChannelsChannelIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdMessagesQueryKey>
  >({
    queryKey: getChannelsChannelIdMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsChannelIdMessagesMutationKey() {
  return ['channels', '/channels/{channel_id}/messages', 'POST'] as const
}

export function getPostChannelsChannelIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsChannelIdMessagesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsChannelIdPresenceQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['presence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/presence', params, keyArgs] as const
}

export function getChannelsChannelIdPresenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['presence']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdPresenceQueryKey>
  >({
    queryKey: getChannelsChannelIdPresenceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .presence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelIdPresence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['presence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelIdPresenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelIdPresence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['presence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelIdPresenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChannelsChannelIdPresenceHistoryQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['presence']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/presence/history', params, keyArgs] as const
}

export function getChannelsChannelIdPresenceHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['presence']['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdPresenceHistoryQueryKey>
  >({
    queryKey: getChannelsChannelIdPresenceHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .presence.history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelIdPresenceHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdPresenceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['presence']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelIdPresenceHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelIdPresenceHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['presence']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdPresenceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['presence']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelIdPresenceHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKeysKeyNameRequestTokenMutationKey() {
  return ['keys', '/keys/{keyName}/requestToken', 'POST'] as const
}

export function getPostKeysKeyNameRequestTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['requestToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['requestToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.keys>['requestToken']['post']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['requestToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysKeyNameRequestTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).requestToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeysKeyNameRequestToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['requestToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['requestToken']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.keys>['requestToken']['post']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['requestToken']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysKeyNameRequestTokenMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPushChannelSubscriptionsQueryKey(
  options?: Parameters<typeof client.push.channelSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['push', '/push/channelSubscriptions', keyArgs] as const
}

export function getPushChannelSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.push.channelSubscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPushChannelSubscriptionsQueryKey>
  >({
    queryKey: getPushChannelSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.push.channelSubscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePushChannelSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushChannelSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push.channelSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPushChannelSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePushChannelSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.channelSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushChannelSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push.channelSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPushChannelSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPushChannelSubscriptionsMutationKey() {
  return ['push', '/push/channelSubscriptions', 'POST'] as const
}

export function getPostPushChannelSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.push.channelSubscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.push.channelSubscriptions.post>[0]
      options?: Parameters<typeof client.push.channelSubscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushChannelSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.channelSubscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushChannelSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.channelSubscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.push.channelSubscriptions.post>[0]
          options?: Parameters<typeof client.push.channelSubscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushChannelSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePushChannelSubscriptionsMutationKey() {
  return ['push', '/push/channelSubscriptions', 'DELETE'] as const
}

export function getDeletePushChannelSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.push.channelSubscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.push.channelSubscriptions.delete>[0]
      options?: Parameters<typeof client.push.channelSubscriptions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePushChannelSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.channelSubscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePushChannelSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.push.channelSubscriptions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.channelSubscriptions.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.push.channelSubscriptions.delete>[0]
          options?: Parameters<typeof client.push.channelSubscriptions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePushChannelSubscriptionsMutationOptions<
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

export function getPushChannelsQueryKey() {
  return ['push', '/push/channels'] as const
}

export function getPushChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.push.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.push.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.push.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPushChannelsQueryKey>
  >({
    queryKey: getPushChannelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.push.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePushChannels<
  TData = Extract<Awaited<ReturnType<typeof client.push.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.push.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPushChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPushChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePushChannels<
  TData = Extract<Awaited<ReturnType<typeof client.push.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.push.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPushChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPushChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPushDeviceRegistrationsQueryKey(
  options?: Parameters<typeof client.push.deviceRegistrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['push', '/push/deviceRegistrations', keyArgs] as const
}

export function getPushDeviceRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>['error'], null>,
>(options?: Parameters<typeof client.push.deviceRegistrations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPushDeviceRegistrationsQueryKey>
  >({
    queryKey: getPushDeviceRegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.push.deviceRegistrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePushDeviceRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushDeviceRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push.deviceRegistrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPushDeviceRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePushDeviceRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.deviceRegistrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushDeviceRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push.deviceRegistrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPushDeviceRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPushDeviceRegistrationsMutationKey() {
  return ['push', '/push/deviceRegistrations', 'POST'] as const
}

export function getPostPushDeviceRegistrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.push.deviceRegistrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.push.deviceRegistrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.push.deviceRegistrations.post>[0]
      options?: Parameters<typeof client.push.deviceRegistrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushDeviceRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.deviceRegistrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushDeviceRegistrations<
  TError = Exclude<Awaited<ReturnType<typeof client.push.deviceRegistrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.deviceRegistrations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.push.deviceRegistrations.post>[0]
          options?: Parameters<typeof client.push.deviceRegistrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushDeviceRegistrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePushDeviceRegistrationsMutationKey() {
  return ['push', '/push/deviceRegistrations', 'DELETE'] as const
}

export function getDeletePushDeviceRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.push.deviceRegistrations.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.push.deviceRegistrations.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.push.deviceRegistrations.delete>[0]
      options?: Parameters<typeof client.push.deviceRegistrations.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePushDeviceRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.deviceRegistrations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePushDeviceRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.push.deviceRegistrations.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.push.deviceRegistrations.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.push.deviceRegistrations.delete>[0]
          options?: Parameters<typeof client.push.deviceRegistrations.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePushDeviceRegistrationsMutationOptions<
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

export function getPushDeviceRegistrationsDeviceIdQueryKey(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
) {
  return ['push', '/push/deviceRegistrations/{device_id}', params] as const
}

export function getPushDeviceRegistrationsDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPushDeviceRegistrationsDeviceIdQueryKey>
  >({
    queryKey: getPushDeviceRegistrationsDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.push
        .deviceRegistrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePushDeviceRegistrationsDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushDeviceRegistrationsDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPushDeviceRegistrationsDeviceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePushDeviceRegistrationsDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushDeviceRegistrationsDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPushDeviceRegistrationsDeviceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPushDeviceRegistrationsDeviceIdMutationKey() {
  return ['push', '/push/deviceRegistrations/{device_id}', 'PUT'] as const
}

export function getPutPushDeviceRegistrationsDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push.deviceRegistrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.push.deviceRegistrations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPushDeviceRegistrationsDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.deviceRegistrations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPushDeviceRegistrationsDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.push.deviceRegistrations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPushDeviceRegistrationsDeviceIdMutationOptions<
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

export function getDeletePushDeviceRegistrationsDeviceIdMutationKey() {
  return ['push', '/push/deviceRegistrations/{device_id}', 'DELETE'] as const
}

export function getDeletePushDeviceRegistrationsDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push.deviceRegistrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePushDeviceRegistrationsDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.deviceRegistrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePushDeviceRegistrationsDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePushDeviceRegistrationsDeviceIdMutationOptions<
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

export function getPatchPushDeviceRegistrationsDeviceIdMutationKey() {
  return ['push', '/push/deviceRegistrations/{device_id}', 'PATCH'] as const
}

export function getPatchPushDeviceRegistrationsDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push.deviceRegistrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.push.deviceRegistrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPushDeviceRegistrationsDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.deviceRegistrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPushDeviceRegistrationsDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push.deviceRegistrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.push.deviceRegistrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.push.deviceRegistrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPushDeviceRegistrationsDeviceIdMutationOptions<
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

export function getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryKey(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
) {
  return ['push', '/push/deviceRegistrations/{device_id}/resetUpdateToken', params] as const
}

export function getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: Parameters<
    ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryKey>
  >({
    queryKey: getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.push
        .deviceRegistrations(params)
        .resetUpdateToken.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePushDeviceRegistrationsDeviceIdResetUpdateToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePushDeviceRegistrationsDeviceIdResetUpdateToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.push.deviceRegistrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.push.deviceRegistrations>['resetUpdateToken']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPushDeviceRegistrationsDeviceIdResetUpdateTokenQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPushPublishMutationKey() {
  return ['push', '/push/publish', 'POST'] as const
}

export function getPostPushPublishMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.push.publish.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.push.publish.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.push.publish.post>[0]
      options?: Parameters<typeof client.push.publish.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushPublish<
  TError = Exclude<Awaited<ReturnType<typeof client.push.publish.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.push.publish.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.push.publish.post>[0]
          options?: Parameters<typeof client.push.publish.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushPublishMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatsQueryKey(options?: Parameters<typeof client.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats', keyArgs] as const
}

export function getStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryKey>
  >({
    queryKey: getStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimeQueryKey() {
  return ['time', '/time'] as const
}

export function getTimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time.get>>['error'], null>,
>(options?: Parameters<typeof client.time.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeQueryKey>
  >({
    queryKey: getTimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTime<
  TData = Extract<Awaited<ReturnType<typeof client.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTime<
  TData = Extract<Awaited<ReturnType<typeof client.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
