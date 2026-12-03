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

export function getConversationsCustomChannels202609QueryKey(
  options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/custom-channels/2026-09', keyArgs] as const
}

export function getConversationsCustomChannels202609QueryOptions(
  options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0],
) {
  return {
    queryKey: getConversationsCustomChannels202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations['custom-channels']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsCustomChannels202609QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConversationsCustomChannels202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations['custom-channels']['2026-09'].get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
) {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}',
    toValue(params),
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getConversationsCustomChannels202609ChannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsCustomChannels202609ChannelIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsCustomChannels202609ChannelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
) {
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
        ['2026-09'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
) {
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
        ['2026-09'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.conversations)['custom-channels']['2026-09']
      >['channel-account-staging-tokens']
    >[0]
  >,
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
        ['2026-09'](toValue(params))
        ['channel-account-staging-tokens'](toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.conversations)['custom-channels']['2026-09']
      >['channel-account-staging-tokens']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdChannelAccountsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.conversations)['custom-channels']['2026-09']
    >['channel-accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](toValue(params))
        ['channel-accounts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsCustomChannels202609ChannelIdChannelAccountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](toValue(params))
          ['channel-accounts'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
) {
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
        ['2026-09'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](toValue(params))
        ['channel-accounts'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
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
                    (typeof client.conversations)['custom-channels']['2026-09']
                  >['channel-accounts']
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
                    (typeof client.conversations)['custom-channels']['2026-09']
                  >['channel-accounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](toValue(params))
          ['channel-accounts'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >[0]
  >,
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
        ['2026-09'](toValue(params))
        ['channel-accounts'](toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
) {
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
        ['2026-09'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
    >[0]
  >,
) {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations['custom-channels']
        ['2026-09'](toValue(params))
        .messages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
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
                    (typeof client.conversations)['custom-channels']['2026-09']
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
                    (typeof client.conversations)['custom-channels']['2026-09']
                  >['messages']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversationsCustomChannels202609ChannelIdMessagesMessageIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](toValue(params))
          .messages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
    >[0]
  >,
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
        ['2026-09'](toValue(params))
        .messages(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.conversations)['custom-channels']['2026-09']
                  >['messages']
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
        { mutationFn?: unknown }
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
