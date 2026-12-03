import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getPlatformKey() {
  return ['platform'] as const
}

export function getPublicKey() {
  return ['public'] as const
}

export function getSurveyKey() {
  return ['survey'] as const
}

export function getPostPlatformApiV1AccountsKey() {
  return ['platform', '/platform/api/v1/accounts', 'POST'] as const
}

export function usePostPlatformApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.platform.api.v1.accounts.post>[0]
      options?: Parameters<typeof client.platform.api.v1.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlatformApiV1AccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.platform.api.v1.accounts.post>[0]
        options?: Parameters<typeof client.platform.api.v1.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.platform.api.v1.accounts.post>[0]
            options?: Parameters<typeof client.platform.api.v1.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlatformApiV1AccountsAccountIdKey(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
) {
  return ['platform', '/platform/api/v1/accounts/{account_id}', params] as const
}

export function useGetPlatformApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlatformApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePlatformApiV1AccountsAccountIdKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}', 'DELETE'] as const
}

export function useDeletePlatformApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlatformApiV1AccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPlatformApiV1AccountsAccountIdKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}', 'PATCH'] as const
}

export function usePatchPlatformApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPlatformApiV1AccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlatformApiV1AccountsAccountIdAccountUsersKey(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
) {
  return ['platform', '/platform/api/v1/accounts/{account_id}/account_users', params] as const
}

export function useGetPlatformApiV1AccountsAccountIdAccountUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AccountsAccountIdAccountUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1
          .accounts(params)
          .account_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlatformApiV1AccountsAccountIdAccountUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AccountsAccountIdAccountUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1
          .accounts(params)
          .account_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlatformApiV1AccountsAccountIdAccountUsersKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}/account_users', 'POST'] as const
}

export function usePostPlatformApiV1AccountsAccountIdAccountUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlatformApiV1AccountsAccountIdAccountUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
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
              ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .accounts(params)
          .account_users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlatformApiV1AccountsAccountIdAccountUsersKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}/account_users', 'DELETE'] as const
}

export function useDeletePlatformApiV1AccountsAccountIdAccountUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlatformApiV1AccountsAccountIdAccountUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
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
              ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .accounts(params)
          .account_users.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlatformApiV1AgentBotsKey() {
  return ['platform', '/platform/api/v1/agent_bots'] as const
}

export function useGetPlatformApiV1AgentBots<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.platform.api.v1.agent_bots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AgentBotsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.agent_bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlatformApiV1AgentBots<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.platform.api.v1.agent_bots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AgentBotsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.agent_bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlatformApiV1AgentBotsKey() {
  return ['platform', '/platform/api/v1/agent_bots', 'POST'] as const
}

export function usePostPlatformApiV1AgentBots<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.platform.api.v1.agent_bots.post>[0]
      options?: Parameters<typeof client.platform.api.v1.agent_bots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlatformApiV1AgentBotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.platform.api.v1.agent_bots.post>[0]
        options?: Parameters<typeof client.platform.api.v1.agent_bots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.platform.api.v1.agent_bots.post>[0]
            options?: Parameters<typeof client.platform.api.v1.agent_bots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1.agent_bots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlatformApiV1AgentBotsIdKey(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
) {
  return ['platform', '/platform/api/v1/agent_bots/{id}', params] as const
}

export function useGetPlatformApiV1AgentBotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AgentBotsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.agent_bots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlatformApiV1AgentBotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1AgentBotsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.agent_bots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePlatformApiV1AgentBotsIdKey() {
  return ['platform', '/platform/api/v1/agent_bots/{id}', 'DELETE'] as const
}

export function useDeletePlatformApiV1AgentBotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlatformApiV1AgentBotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .agent_bots(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPlatformApiV1AgentBotsIdKey() {
  return ['platform', '/platform/api/v1/agent_bots/{id}', 'PATCH'] as const
}

export function usePatchPlatformApiV1AgentBotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPlatformApiV1AgentBotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .agent_bots(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlatformApiV1UsersKey() {
  return ['platform', '/platform/api/v1/users', 'POST'] as const
}

export function usePostPlatformApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.api.v1.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.platform.api.v1.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.platform.api.v1.users.post>[0]
      options?: Parameters<typeof client.platform.api.v1.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlatformApiV1UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.platform.api.v1.users.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.platform.api.v1.users.post>[0]
        options?: Parameters<typeof client.platform.api.v1.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.platform.api.v1.users.post>[0]
            options?: Parameters<typeof client.platform.api.v1.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlatformApiV1UsersIdKey(
  params: Parameters<typeof client.platform.api.v1.users>[0],
) {
  return ['platform', '/platform/api/v1/users/{id}', params] as const
}

export function useGetPlatformApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1UsersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlatformApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1UsersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePlatformApiV1UsersIdKey() {
  return ['platform', '/platform/api/v1/users/{id}', 'DELETE'] as const
}

export function useDeletePlatformApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlatformApiV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .users(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPlatformApiV1UsersIdKey() {
  return ['platform', '/platform/api/v1/users/{id}', 'PATCH'] as const
}

export function usePatchPlatformApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPlatformApiV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .users(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlatformApiV1UsersIdLoginKey(
  params: Parameters<typeof client.platform.api.v1.users>[0],
) {
  return ['platform', '/platform/api/v1/users/{id}/login', params] as const
}

export function useGetPlatformApiV1UsersIdLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1UsersIdLoginKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.users(params).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlatformApiV1UsersIdLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlatformApiV1UsersIdLoginKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.platform.api.v1.users(params).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlatformApiV1UsersIdTokenKey() {
  return ['platform', '/platform/api/v1/users/{id}/token', 'POST'] as const
}

export function usePostPlatformApiV1UsersIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlatformApiV1UsersIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[0]
        options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.platform.api.v1.users>['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.platform.api.v1
          .users(params)
          .token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicApiV1InboxesInboxIdentifierKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
) {
  return ['public', '/public/api/v1/inboxes/{inbox_identifier}', params] as const
}

export function useGetPublicApiV1InboxesInboxIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1.inboxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiV1InboxesInboxIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1.inboxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsKey() {
  return ['public', '/public/api/v1/inboxes/{inbox_identifier}/contacts', 'POST'] as const
}

export function usePostPublicApiV1InboxesInboxIdentifierContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicApiV1InboxesInboxIdentifierContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
    params,
    params2,
  ] as const
}

export function useGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
    'PATCH',
  ] as const
}

export function usePatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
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
              ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
    params,
    params2,
  ] as const
}

export function useGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.api.v1.inboxes>['contacts']
      >['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsKey(
            params,
            params2,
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
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.api.v1.inboxes>['contacts']
      >['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsKey(
            params,
            params2,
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
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
    'POST',
  ] as const
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']
          >['conversations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']
          >['conversations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']
          >['conversations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']
          >['conversations']['post']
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
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_status',
    'POST',
  ] as const
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_status']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_status']['post']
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
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['toggle_status']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['toggle_status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .toggle_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_typing',
    'POST',
  ] as const
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_typing']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_typing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_typing']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_typing']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_typing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_typing']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_typing']['post']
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
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['toggle_typing']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['toggle_typing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .toggle_typing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/update_last_seen',
    'POST',
  ] as const
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['update_last_seen']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['update_last_seen']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['update_last_seen']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['update_last_seen']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['update_last_seen']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['update_last_seen']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['update_last_seen']['post']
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
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['update_last_seen']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['update_last_seen']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .update_last_seen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
    params,
    params2,
    params3,
  ] as const
}

export function useGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
    'POST',
  ] as const
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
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
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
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
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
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
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages/{message_id}',
    'PATCH',
  ] as const
}

export function usePatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
    >['messages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']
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
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']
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
    getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']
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
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']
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
                  ReturnType<
                    ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                  >['conversations']
                >['messages']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                  >['conversations']
                >['messages']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.v1
          .inboxes(params)
          .contacts(params2)
          .conversations(params3)
          .messages(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSurveyResponsesConversationUuidKey(
  params: Parameters<typeof client.survey.responses>[0],
) {
  return ['survey', '/survey/responses/{conversation_uuid}', params] as const
}

export function useGetSurveyResponsesConversationUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.survey.responses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.survey.responses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSurveyResponsesConversationUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.survey.responses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSurveyResponsesConversationUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.survey.responses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.survey.responses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSurveyResponsesConversationUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.survey.responses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}', params] as const
}

export function useGetApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdKey() {
  return ['api', '/api/v1/accounts/{account_id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.accounts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdAuditLogsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/audit_logs', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdAuditLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAuditLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).audit_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdAuditLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAuditLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).audit_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdAgentBotsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots', params] as const
}

export function useGetApiV1AccountsAccountIdAgentBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAgentBotsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).agent_bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdAgentBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAgentBotsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).agent_bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdAgentBotsKey() {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdAgentBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdAgentBotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agent_bots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdAgentBotsIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots/{id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdAgentBotsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAgentBotsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agent_bots(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdAgentBotsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAgentBotsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agent_bots(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdAgentBotsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdAgentBotsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdAgentBotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agent_bots(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdAgentBotsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdAgentBotsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdAgentBotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agent_bots(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdAgentsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/agents', params] as const
}

export function useGetApiV1AccountsAccountIdAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAgentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAgentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdAgentsKey() {
  return ['api', '/api/v1/accounts/{account_id}/agents', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdAgentsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/agents/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdAgentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdAgentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agents(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdAgentsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/agents/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdAgentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdAgentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .agents(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCannedResponsesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses', params] as const
}

export function useGetApiV1AccountsAccountIdCannedResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCannedResponsesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .canned_responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCannedResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCannedResponsesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .canned_responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdCannedResponsesKey() {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdCannedResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdCannedResponsesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']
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
              ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .canned_responses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdCannedResponsesIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdCannedResponsesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdCannedResponsesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .canned_responses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdCannedResponsesIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdCannedResponsesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdCannedResponsesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .canned_responses(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCustomAttributeDefinitionsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1AccountsAccountIdCustomAttributeDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomAttributeDefinitionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCustomAttributeDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomAttributeDefinitionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdCustomAttributeDefinitionsKey() {
  return ['api', '/api/v1/accounts/{account_id}/custom_attribute_definitions', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdCustomAttributeDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdCustomAttributeDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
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
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['delete']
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
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
    'PATCH',
  ] as const
}

export function usePatchApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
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
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdCustomAttributeDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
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
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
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
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_attribute_definitions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdContactsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/contacts', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdContactsKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdContactsIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdContactsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdContactsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AccountsAccountIdContactsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}', 'PUT'] as const
}

export function usePutApiV1AccountsAccountIdContactsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AccountsAccountIdContactsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdContactsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdContactsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdContactsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdContactsIdConversationsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/contacts/{id}/conversations',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdContactsIdConversations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdConversationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdContactsIdConversations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdConversationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['conversations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdContactsIdLabelsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}/labels', params, params2] as const
}

export function useGetApiV1AccountsAccountIdContactsIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdLabelsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdContactsIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdLabelsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdContactsIdLabelsKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}/labels', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdContactsIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdContactsIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdContactsSearchKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/contacts/search', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdContactsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdContactsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdContactsFilterKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/filter', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdContactsFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdContactsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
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
              ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts.filter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdContactsIdContactInboxesKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}/contact_inboxes', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdContactsIdContactInboxes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['contact_inboxes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contact_inboxes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['contacts']
          >['contact_inboxes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['contacts']
          >['contact_inboxes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdContactsIdContactInboxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contact_inboxes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['contacts']
          >['contact_inboxes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['contacts']
          >['contact_inboxes']['post']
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
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['contact_inboxes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['contact_inboxes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .contact_inboxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdContactsIdContactableInboxesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/contacts/{id}/contactable_inboxes',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdContactsIdContactableInboxes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contactable_inboxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['contacts']
      >['contactable_inboxes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdContactableInboxesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contactable_inboxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .contactable_inboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdContactsIdContactableInboxes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contactable_inboxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['contacts']
      >['contactable_inboxes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdContactsIdContactableInboxesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contactable_inboxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .contacts(params2)
          .contactable_inboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdDataExportsKey() {
  return ['api', '/api/v1/accounts/{account_id}/data_exports', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdDataExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdDataExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['data_exports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .data_exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdActionsContactMergeKey() {
  return ['api', '/api/v1/accounts/{account_id}/actions/contact_merge', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdActionsContactMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdActionsContactMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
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
              ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .actions.contact_merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdAutomationRulesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/automation_rules', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdAutomationRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAutomationRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdAutomationRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAutomationRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdAutomationRulesKey() {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdAutomationRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdAutomationRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']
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
              ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdAutomationRulesIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules/{id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdAutomationRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAutomationRulesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdAutomationRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdAutomationRulesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdAutomationRulesIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdAutomationRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdAutomationRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdAutomationRulesIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdAutomationRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdAutomationRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .automation_rules(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdPortalsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/portals', params] as const
}

export function useGetApiV1AccountsAccountIdPortals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdPortalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).portals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdPortals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdPortalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).portals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdPortalsKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdPortals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdPortalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .portals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdPortalsPortalSlugKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdPortalsPortalSlug<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdPortalsPortalSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .portals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdPortalsPortalSlug<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdPortalsPortalSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .portals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdPortalsPortalSlugKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdPortalsPortalSlug<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdPortalsPortalSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .portals(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdPortalsPortalSlugCategoriesKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}/categories', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdPortalsPortalSlugCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdPortalsPortalSlugCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .portals(params2)
          .categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdPortalsPortalSlugArticlesKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}/articles', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdPortalsPortalSlugArticles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdPortalsPortalSlugArticlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .portals(params2)
          .articles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdConversationsMetaKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/conversations/meta', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdConversationsMeta<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsMetaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations.meta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdConversationsMeta<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsMetaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations.meta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdConversationsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/conversations', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdConversations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdConversations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsKey() {
  return ['api', '/api/v1/accounts/{account_id}/conversations', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdConversations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdConversationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['conversations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsFilterKey() {
  return ['api', '/api/v1/accounts/{account_id}/conversations/filter', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdConversationsFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdConversationsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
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
              ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations.filter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdConversationsConversationIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdConversationsConversationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdConversationsConversationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdConversationsConversationIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/conversations/{conversation_id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdConversationsConversationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdConversationsConversationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdToggleStatusKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_status',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdToggleStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_status']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdToggleStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_status']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_status']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .toggle_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdTogglePriorityKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_priority',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdTogglePriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_priority']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_priority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_priority']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_priority']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdTogglePriorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_priority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_priority']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_priority']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_priority']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_priority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .toggle_priority.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_typing_status',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_typing_status']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_typing_status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_typing_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_typing_status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_typing_status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_typing_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_typing_status']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_typing_status']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_typing_status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .toggle_typing_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/update_last_seen',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['update_last_seen']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['update_last_seen']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['update_last_seen']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['update_last_seen']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['update_last_seen']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['update_last_seen']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['update_last_seen']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['update_last_seen']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['update_last_seen']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .update_last_seen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdCustomAttributesKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/custom_attributes',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdCustomAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['custom_attributes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['custom_attributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['custom_attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['custom_attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdCustomAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['custom_attributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['custom_attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['custom_attributes']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['custom_attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['custom_attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .custom_attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/destroy_custom_attributes',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['destroy_custom_attributes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['destroy_custom_attributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['destroy_custom_attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['destroy_custom_attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['destroy_custom_attributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['destroy_custom_attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['destroy_custom_attributes']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['destroy_custom_attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['destroy_custom_attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .destroy_custom_attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdAssignmentsKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/assignments',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['assignments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['assignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['assignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['assignments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['assignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['assignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['assignments']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['assignments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['assignments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .assignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdConversationsConversationIdLabelsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdConversationsConversationIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdLabelsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdConversationsConversationIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdLabelsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdLabelsKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['labels']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['labels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdConversationsConversationIdReportingEventsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/reporting_events',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdConversationsConversationIdReportingEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['reporting_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['conversations']
      >['reporting_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdReportingEventsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['reporting_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .reporting_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdConversationsConversationIdReportingEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['reporting_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['conversations']
      >['reporting_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdReportingEventsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['reporting_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .reporting_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdBrandedEmailLayoutKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/branded_email_layout', params] as const
}

export function useGetApiV1AccountsAccountIdBrandedEmailLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdBrandedEmailLayoutKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .branded_email_layout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdBrandedEmailLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdBrandedEmailLayoutKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .branded_email_layout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdBrandedEmailLayoutKey() {
  return ['api', '/api/v1/accounts/{account_id}/branded_email_layout', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdBrandedEmailLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdBrandedEmailLayoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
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
              ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .branded_email_layout.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdInboxesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inboxes', params] as const
}

export function useGetApiV1AccountsAccountIdInboxes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).inboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdInboxes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).inboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdInboxesKey() {
  return ['api', '/api/v1/accounts/{account_id}/inboxes', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdInboxes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdInboxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdInboxesIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdInboxesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdInboxesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdInboxesIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdInboxesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdInboxesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdInboxesIdMessageTemplatesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/accounts/{account_id}/inboxes/{id}/message_templates',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AccountsAccountIdInboxesIdMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['message_templates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesIdMessageTemplatesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['message_templates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .message_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdInboxesIdMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['message_templates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesIdMessageTemplatesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['message_templates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .message_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdInboxesIdAgentBotKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}/agent_bot', params, params2] as const
}

export function useGetApiV1AccountsAccountIdInboxesIdAgentBot<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesIdAgentBotKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .agent_bot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdInboxesIdAgentBot<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxesIdAgentBotKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .agent_bot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdInboxesIdSetAgentBotKey() {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}/set_agent_bot', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdInboxesIdSetAgentBot<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['set_agent_bot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdInboxesIdSetAgentBotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['set_agent_bot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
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
                ReturnType<typeof client.api.v1.accounts>['inboxes']
              >['set_agent_bot']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['inboxes']
              >['set_agent_bot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inboxes(params2)
          .set_agent_bot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdInboxMembersInboxIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members/{inbox_id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdInboxMembersInboxId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxMembersInboxIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inbox_members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdInboxMembersInboxId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdInboxMembersInboxIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inbox_members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdInboxMembersKey() {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdInboxMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdInboxMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inbox_members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdInboxMembersKey() {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdInboxMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdInboxMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']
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
              ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inbox_members.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdInboxMembersKey() {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdInboxMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdInboxMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .inbox_members.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdLabelsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/labels', params] as const
}

export function useGetApiV1AccountsAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdLabelsKey() {
  return ['api', '/api/v1/accounts/{account_id}/labels', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdLabelsIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/labels/{id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdLabelsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .labels(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdLabelsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .labels(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdLabelsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/labels/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdLabelsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/labels/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .labels(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdConversationsConversationIdMessagesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AccountsAccountIdConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdMessagesKey(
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
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdConversationsConversationIdMessagesKey(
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
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdMessagesKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages',
    'POST',
  ] as const
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdConversationsConversationIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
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
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['delete']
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
                ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .messages(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}',
    'PATCH',
  ] as const
}

export function usePatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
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
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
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
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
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
                ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .conversations(params2)
          .messages(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdIntegrationsAppsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/integrations/apps', params] as const
}

export function useGetApiV1AccountsAccountIdIntegrationsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdIntegrationsAppsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .integrations.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdIntegrationsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdIntegrationsAppsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .integrations.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdIntegrationsHooksKey() {
  return ['api', '/api/v1/accounts/{account_id}/integrations/hooks', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdIntegrationsHooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdIntegrationsHooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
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
              ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .integrations.hooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdIntegrationsHooksHookIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdIntegrationsHooksHookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdIntegrationsHooksHookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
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
                ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .integrations.hooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdIntegrationsHooksHookIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdIntegrationsHooksHookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdIntegrationsHooksHookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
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
                ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .integrations.hooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProfileKey() {
  return ['api', '/api/v1/profile'] as const
}

export function useGetApiV1Profile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Profile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ProfileKey() {
  return ['api', '/api/v1/profile', 'PUT'] as const
}

export function usePutApiV1Profile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.profile.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.profile.put>[0]
      options?: Parameters<typeof client.api.v1.profile.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.profile.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.profile.put>[0]
        options?: Parameters<typeof client.api.v1.profile.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.profile.put>[0]
            options?: Parameters<typeof client.api.v1.profile.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.profile.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdTeamsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/teams', params] as const
}

export function useGetApiV1AccountsAccountIdTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdTeamsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdTeamsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdTeamsKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdTeamsTeamIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdTeamsTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdTeamsTeamIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdTeamsTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdTeamsTeamIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdTeamsTeamIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdTeamsTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdTeamsTeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdTeamsTeamIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdTeamsTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdTeamsTeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/teams/{team_id}/team_members',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .team_members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .team_members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}/team_members', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .team_members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}/team_members', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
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
                ReturnType<typeof client.api.v1.accounts>['teams']
              >['team_members']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['teams']
              >['team_members']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .team_members.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}/team_members', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdTeamsTeamIdTeamMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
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
                ReturnType<typeof client.api.v1.accounts>['teams']
              >['team_members']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['teams']
              >['team_members']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .teams(params2)
          .team_members.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCustomFiltersKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/custom_filters', params] as const
}

export function useGetApiV1AccountsAccountIdCustomFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCustomFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdCustomFiltersKey() {
  return ['api', '/api/v1/accounts/{account_id}/custom_filters', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdCustomFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdCustomFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
    params,
    params2,
  ] as const
}

export function useGetApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
    'PATCH',
  ] as const
}

export function usePatchApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdCustomFiltersCustomFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .custom_filters(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdWebhooksKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/webhooks', params] as const
}

export function useGetApiV1AccountsAccountIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdWebhooksKey() {
  return ['api', '/api/v1/accounts/{account_id}/webhooks', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdWebhooksWebhookIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdWebhooksWebhookIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/webhooks/{webhook_id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .webhooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdReportingEventsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/reporting_events', params, keyArgs] as const
}

export function useGetApiV1AccountsAccountIdReportingEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdReportingEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .reporting_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdReportingEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdReportingEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .reporting_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports', params] as const
}

export function useGetApiV2AccountsAccountIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.accounts(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.accounts(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsSummaryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/summary', params] as const
}

export function useGetApiV2AccountsAccountIdReportsSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReportsSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsConversationsKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/conversations', params] as const
}

export function useGetApiV2AccountsAccountIdReportsConversations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsConversationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReportsConversations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsConversationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsConversationsIndexKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/conversations/', params] as const
}

export function useGetApiV2AccountsAccountIdReportsConversationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsConversationsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReportsConversationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsConversationsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdSummaryReportsChannelKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/channel', params] as const
}

export function useGetApiV2AccountsAccountIdSummaryReportsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsChannelKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.channel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdSummaryReportsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsChannelKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.channel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdSummaryReportsInboxKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/inbox', params] as const
}

export function useGetApiV2AccountsAccountIdSummaryReportsInbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsInboxKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.inbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdSummaryReportsInbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsInboxKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.inbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdSummaryReportsAgentKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/agent', params] as const
}

export function useGetApiV2AccountsAccountIdSummaryReportsAgent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsAgentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.agent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdSummaryReportsAgent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsAgentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.agent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdSummaryReportsTeamKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/team', params] as const
}

export function useGetApiV2AccountsAccountIdSummaryReportsTeam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsTeamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.team.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdSummaryReportsTeam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdSummaryReportsTeamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .summary_reports.team.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsFirstResponseTimeDistributionKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return [
    'api',
    '/api/v2/accounts/{account_id}/reports/first_response_time_distribution',
    params,
  ] as const
}

export function useGetApiV2AccountsAccountIdReportsFirstResponseTimeDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v2.accounts
            >['reports']['first_response_time_distribution']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.api.v2.accounts
      >['reports']['first_response_time_distribution']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsFirstResponseTimeDistributionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v2.accounts
            >['reports']['first_response_time_distribution']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.first_response_time_distribution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReportsFirstResponseTimeDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v2.accounts
            >['reports']['first_response_time_distribution']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.api.v2.accounts
      >['reports']['first_response_time_distribution']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsFirstResponseTimeDistributionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v2.accounts
            >['reports']['first_response_time_distribution']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.first_response_time_distribution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsInboxLabelMatrixKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/inbox_label_matrix', params] as const
}

export function useGetApiV2AccountsAccountIdReportsInboxLabelMatrix<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsInboxLabelMatrixKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.inbox_label_matrix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReportsInboxLabelMatrix<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsInboxLabelMatrixKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.inbox_label_matrix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AccountsAccountIdReportsOutgoingMessagesCountKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/accounts/{account_id}/reports/outgoing_messages_count',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV2AccountsAccountIdReportsOutgoingMessagesCount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsOutgoingMessagesCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.outgoing_messages_count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AccountsAccountIdReportsOutgoingMessagesCount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AccountsAccountIdReportsOutgoingMessagesCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .accounts(params)
          .reports.outgoing_messages_count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIdConversationsConversationIdMessagesKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
) {
  return [
    'accounts',
    '/accounts/{account_id}/conversations/{conversation_id}/messages',
    params,
    params2,
  ] as const
}

export function useGetAccountsAccountIdConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdConversationsConversationIdMessagesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .conversations(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdConversationsConversationIdMessagesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .conversations(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCampaignsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/campaigns', params] as const
}

export function useGetApiV1AccountsAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCampaignsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCampaignsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsAccountIdCampaignsKey() {
  return ['api', '/api/v1/accounts/{account_id}/campaigns', 'POST'] as const
}

export function usePostApiV1AccountsAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsAccountIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsAccountIdCampaignsIdKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/campaigns/{id}', params, params2] as const
}

export function useGetApiV1AccountsAccountIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCampaignsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsAccountIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsAccountIdCampaignsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AccountsAccountIdCampaignsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/campaigns/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AccountsAccountIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AccountsAccountIdCampaignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .campaigns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AccountsAccountIdCampaignsIdKey() {
  return ['api', '/api/v1/accounts/{account_id}/campaigns/{id}', 'PATCH'] as const
}

export function usePatchApiV1AccountsAccountIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsAccountIdCampaignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .campaigns(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
