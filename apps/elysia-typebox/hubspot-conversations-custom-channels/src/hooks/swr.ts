import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getGetConversationsCustomChannels202609Key(
  options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/custom-channels/2026-09', keyArgs] as const
}

export function useGetConversationsCustomChannels202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations['custom-channels']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsCustomChannels202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.conversations['custom-channels']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsCustomChannels202609Key() {
  return ['conversations', '/conversations/custom-channels/2026-09', 'POST'] as const
}

export function usePostConversationsCustomChannels202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCustomChannels202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[0]
        options?: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.conversations)['custom-channels']['2026-09']['post']>[0]
            options?: Parameters<
              (typeof client.conversations)['custom-channels']['2026-09']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']['2026-09'].post(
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

export function getGetConversationsCustomChannels202609ChannelIdKey(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
) {
  return ['conversations', '/conversations/custom-channels/2026-09/{channelId}', params] as const
}

export function useGetConversationsCustomChannels202609ChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsCustomChannels202609ChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConversationsCustomChannels202609ChannelIdKey() {
  return ['conversations', '/conversations/custom-channels/2026-09/{channelId}', 'DELETE'] as const
}

export function useDeleteConversationsCustomChannels202609ChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsCustomChannels202609ChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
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
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConversationsCustomChannels202609ChannelIdKey() {
  return ['conversations', '/conversations/custom-channels/2026-09/{channelId}', 'PATCH'] as const
}

export function usePatchConversationsCustomChannels202609ChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchConversationsCustomChannels202609ChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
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
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-account-staging-tokens/{accountToken}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.conversations)['custom-channels']['2026-09']
    >['channel-account-staging-tokens']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-account-staging-tokens'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsCustomChannels202609ChannelIdChannelAccountsKey(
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

export function useGetConversationsCustomChannels202609ChannelIdChannelAccounts<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.conversations)['custom-channels']['2026-09']
      >['channel-accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdChannelAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsCustomChannels202609ChannelIdChannelAccounts<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.conversations)['custom-channels']['2026-09']
      >['channel-accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdChannelAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsCustomChannels202609ChannelIdChannelAccountsKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCustomChannels202609ChannelIdChannelAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-accounts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdKey(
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

export function useGetConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdKey(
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
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-accounts'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdKey(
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
                (typeof client.conversations)['custom-channels']['2026-09']
              >['channel-accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-accounts'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['channel-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          ['channel-accounts'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsCustomChannels202609ChannelIdMessagesKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/messages',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCustomChannels202609ChannelIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.conversations)['custom-channels']['2026-09']
              >['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.conversations)['custom-channels']['2026-09']
              >['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsCustomChannels202609ChannelIdMessagesMessageIdKey(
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

export function useGetConversationsCustomChannels202609ChannelIdMessagesMessageId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdMessagesMessageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .messages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsCustomChannels202609ChannelIdMessagesMessageId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsCustomChannels202609ChannelIdMessagesMessageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .messages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchConversationsCustomChannels202609ChannelIdMessagesMessageIdKey() {
  return [
    'conversations',
    '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<(typeof client.conversations)['custom-channels']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchConversationsCustomChannels202609ChannelIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.conversations)['custom-channels']['2026-09']>['messages']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations['custom-channels']
          ['2026-09'](params)
          .messages(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
