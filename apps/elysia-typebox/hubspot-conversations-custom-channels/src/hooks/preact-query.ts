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

export function getConversationsCustomChannels202609QueryKey(
  options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/custom-channels/2026-09', keyArgs] as const
}

export function getConversationsCustomChannels202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsCustomChannels202609QueryKey>
  >({
    queryKey: getConversationsCustomChannels202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations['custom-channels']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsCustomChannels202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsCustomChannels202609QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsCustomChannels202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsCustomChannels202609QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsCustomChannels202609MutationKey() {
  return ['conversations', '/conversations/custom-channels/2026-09', 'POST'] as const
}

export function getPostConversationsCustomChannels202609MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCustomChannels202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']['2026-09'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCustomChannels202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[0]
          options?: Parameters<
            (typeof client.conversations)['custom-channels']['2026-09']['post']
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
  const mutationDefaults = getPostConversationsCustomChannels202609MutationOptions<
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

export function getConversationsCustomChannels202609ChannelIdQueryKey(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
) {
  return ['conversations', '/conversations/custom-channels/2026-09/{channelId}', params] as const
}

export function getConversationsCustomChannels202609ChannelIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsCustomChannels202609ChannelIdQueryKey>
  >({
    queryKey: getConversationsCustomChannels202609ChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsCustomChannels202609ChannelId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609ChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsCustomChannels202609ChannelId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609ChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteConversationsCustomChannels202609ChannelIdMutationKey() {
  return ['conversations', '/conversations/custom-channels/2026-09/{channelId}', 'DELETE'] as const
}

export function getDeleteConversationsCustomChannels202609ChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsCustomChannels202609ChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsCustomChannels202609ChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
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
  const mutationDefaults = getDeleteConversationsCustomChannels202609ChannelIdMutationOptions<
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

export function getPatchConversationsCustomChannels202609ChannelIdMutationKey() {
  return ['conversations', '/conversations/custom-channels/2026-09/{channelId}', 'PATCH'] as const
}

export function getPatchConversationsCustomChannels202609ChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConversationsCustomChannels202609ChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConversationsCustomChannels202609ChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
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
  const mutationDefaults = getPatchConversationsCustomChannels202609ChannelIdMutationOptions<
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

export function getPatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenMutationKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-account-staging-tokens/{accountToken}',
    'PATCH',
  ] as const
}

export function getPatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-account-staging-tokens']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.conversations)['custom-channels']['2026-09']
    >['channel-account-staging-tokens']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
            >['channel-account-staging-tokens']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-account-staging-tokens']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-account-staging-tokens']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        ['channel-account-staging-tokens'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-account-staging-tokens']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.conversations)['custom-channels']['2026-09']
    >['channel-account-staging-tokens']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.conversations)['custom-channels']['2026-09']
                >['channel-account-staging-tokens']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-account-staging-tokens']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-account-staging-tokens']
            >['patch']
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
    getPatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.conversations)['custom-channels']['2026-09']
    >['channel-accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
    params,
    keyArgs,
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdChannelAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.conversations)['custom-channels']['2026-09']
    >['channel-accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey>
  >({
    queryKey: getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        ['channel-accounts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsCustomChannels202609ChannelIdChannelAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.conversations)['custom-channels']['2026-09']
      >['channel-accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdChannelAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsCustomChannels202609ChannelIdChannelAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.conversations)['custom-channels']['2026-09']
      >['channel-accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdChannelAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsCustomChannels202609ChannelIdChannelAccountsMutationKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
    'POST',
  ] as const
}

export function getPostConversationsCustomChannels202609ChannelIdChannelAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCustomChannels202609ChannelIdChannelAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        ['channel-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCustomChannels202609ChannelIdChannelAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.conversations)['custom-channels']['2026-09']
        >['channel-accounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
            >['channel-accounts']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
            >['channel-accounts']['post']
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
    getPostConversationsCustomChannels202609ChannelIdChannelAccountsMutationOptions<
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

export function getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
            >['channel-accounts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey
    >
  >({
    queryKey: getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        ['channel-accounts'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.conversations)['custom-channels']['2026-09']
                >['channel-accounts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.conversations)['custom-channels']['2026-09']
                >['channel-accounts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdMutationKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
    'PATCH',
  ] as const
}

export function getPatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
            >['channel-accounts']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        ['channel-accounts'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['channel-accounts']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.conversations)['custom-channels']['2026-09']
                >['channel-accounts']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']
            >['patch']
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
    getPatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsCustomChannels202609ChannelIdMessagesMutationKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/messages',
    'POST',
  ] as const
}

export function getPostConversationsCustomChannels202609ChannelIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.conversations)['custom-channels']['2026-09']
          >['messages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCustomChannels202609ChannelIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCustomChannels202609ChannelIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['messages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
            >['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.conversations)['custom-channels']['2026-09']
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
  const mutationDefaults = getPostConversationsCustomChannels202609ChannelIdMessagesMutationOptions<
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

export function getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
) {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
    params,
    params2,
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey>
  >({
    queryKey: getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        .messages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsCustomChannels202609ChannelIdMessagesMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsCustomChannels202609ChannelIdMessagesMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchConversationsCustomChannels202609ChannelIdMessagesMessageIdMutationKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
    'PATCH',
  ] as const
}

export function getPatchConversationsCustomChannels202609ChannelIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConversationsCustomChannels202609ChannelIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](params)
        .messages(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConversationsCustomChannels202609ChannelIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
            >['patch']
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
    getPatchConversationsCustomChannels202609ChannelIdMessagesMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
