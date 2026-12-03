import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getCobrandKey() {
  return ['cobrand'] as const
}

export function getConfigsKey() {
  return ['configs'] as const
}

export function getDataExtractsKey() {
  return ['dataExtracts'] as const
}

export function getDerivedKey() {
  return ['derived'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getHoldingsKey() {
  return ['holdings'] as const
}

export function getProviderAccountsKey() {
  return ['providerAccounts'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getStatementsKey() {
  return ['statements'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVerificationKey() {
  return ['verification'] as const
}

export function getVerifyAccountKey() {
  return ['verifyAccount'] as const
}

export function getGetAccountsKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.post>[0]
        options?: Parameters<typeof client.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsEvaluateAddressKey() {
  return ['accounts', '/accounts/evaluateAddress', 'POST'] as const
}

export function usePostAccountsEvaluateAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
      options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsEvaluateAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
        options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
            options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.evaluateAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsHistoricalBalancesKey(
  options?: Parameters<typeof client.accounts.historicalBalances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/historicalBalances', keyArgs] as const
}

export function useGetAccountsHistoricalBalances<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.historicalBalances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsHistoricalBalancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.historicalBalances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsHistoricalBalances<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.historicalBalances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsHistoricalBalancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.historicalBalances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIdKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', params, keyArgs] as const
}

export function useGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIdKey() {
  return ['accounts', '/accounts/{accountId}', 'PUT'] as const
}

export function usePutAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthApiKeyKey() {
  return ['auth', '/auth/apiKey'] as const
}

export function useGetAuthApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.apiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.apiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.apiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.apiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthApiKeyKey() {
  return ['auth', '/auth/apiKey', 'POST'] as const
}

export function usePostAuthApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.apiKey.post>[0]
      options?: Parameters<typeof client.auth.apiKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.apiKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.apiKey.post>[0]
        options?: Parameters<typeof client.auth.apiKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.apiKey.post>[0]
            options?: Parameters<typeof client.auth.apiKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.apiKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthApiKeyKeyKey() {
  return ['auth', '/auth/apiKey/{key}', 'DELETE'] as const
}

export function useDeleteAuthApiKeyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.apiKey>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthApiKeyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.apiKey(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthTokenKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.token.post>[0]
        options?: Parameters<typeof client.auth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.token.post>[0]
            options?: Parameters<typeof client.auth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthTokenKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function useDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.token.delete>[0]
        options?: Parameters<typeof client.auth.token.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.token.delete>[0]
            options?: Parameters<typeof client.auth.token.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.token.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCobrandConfigNotificationsEventsKey(
  options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cobrand', '/cobrand/config/notifications/events', keyArgs] as const
}

export function useGetCobrandConfigNotificationsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCobrandConfigNotificationsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cobrand.config.notifications.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCobrandConfigNotificationsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCobrandConfigNotificationsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cobrand.config.notifications.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCobrandConfigNotificationsEventsEventNameKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'PUT'] as const
}

export function usePutCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCobrandConfigNotificationsEventsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['put']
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
              ReturnType<typeof client.cobrand.config.notifications.events>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cobrand.config.notifications
          .events(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCobrandConfigNotificationsEventsEventNameKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'POST'] as const
}

export function usePostCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCobrandConfigNotificationsEventsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['post']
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
              ReturnType<typeof client.cobrand.config.notifications.events>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cobrand.config.notifications
          .events(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCobrandConfigNotificationsEventsEventNameKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'DELETE'] as const
}

export function useDeleteCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCobrandConfigNotificationsEventsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.cobrand.config.notifications.events>['delete']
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
              ReturnType<typeof client.cobrand.config.notifications.events>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cobrand.config.notifications
          .events(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCobrandLoginKey() {
  return ['cobrand', '/cobrand/login', 'POST'] as const
}

export function usePostCobrandLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cobrand.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cobrand.login.post>[0]
      options?: Parameters<typeof client.cobrand.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCobrandLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cobrand.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cobrand.login.post>[0]
        options?: Parameters<typeof client.cobrand.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cobrand.login.post>[0]
            options?: Parameters<typeof client.cobrand.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cobrand.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCobrandLogoutKey() {
  return ['cobrand', '/cobrand/logout', 'POST'] as const
}

export function usePostCobrandLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cobrand.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.cobrand.logout.post>[0]
      options?: Parameters<typeof client.cobrand.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCobrandLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cobrand.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.cobrand.logout.post>[0]
        options?: Parameters<typeof client.cobrand.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.cobrand.logout.post>[0]
            options?: Parameters<typeof client.cobrand.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cobrand.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCobrandPublicKeyKey() {
  return ['cobrand', '/cobrand/publicKey'] as const
}

export function useGetCobrandPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cobrand.publicKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCobrandPublicKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cobrand.publicKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCobrandPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cobrand.publicKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCobrandPublicKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cobrand.publicKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigsNotificationsEventsKey(
  options?: Parameters<typeof client.configs.notifications.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['configs', '/configs/notifications/events', keyArgs] as const
}

export function useGetConfigsNotificationsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.configs.notifications.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigsNotificationsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configs.notifications.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigsNotificationsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.configs.notifications.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigsNotificationsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configs.notifications.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConfigsNotificationsEventsEventNameKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'PUT'] as const
}

export function usePutConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.configs.notifications.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
        options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConfigsNotificationsEventsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
        options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
            options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.configs.notifications
          .events(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConfigsNotificationsEventsEventNameKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'POST'] as const
}

export function usePostConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.configs.notifications.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
        options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConfigsNotificationsEventsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
        options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
            options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.configs.notifications
          .events(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConfigsNotificationsEventsEventNameKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'DELETE'] as const
}

export function useDeleteConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.configs.notifications.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConfigsNotificationsEventsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.configs.notifications.events>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.configs.notifications
          .events(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigsPublicKeyKey() {
  return ['configs', '/configs/publicKey'] as const
}

export function useGetConfigsPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.configs.publicKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigsPublicKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configs.publicKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigsPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.configs.publicKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigsPublicKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configs.publicKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataExtractsEventsKey(
  options: Parameters<typeof client.dataExtracts.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataExtracts', '/dataExtracts/events', keyArgs] as const
}

export function useGetDataExtractsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.dataExtracts.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataExtractsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dataExtracts.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dataExtracts.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataExtractsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.dataExtracts.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataExtractsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dataExtracts.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dataExtracts.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataExtractsUserDataKey(
  options: Parameters<typeof client.dataExtracts.userData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataExtracts', '/dataExtracts/userData', keyArgs] as const
}

export function useGetDataExtractsUserData<
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.dataExtracts.userData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataExtractsUserDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dataExtracts.userData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataExtractsUserData<
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.dataExtracts.userData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataExtractsUserDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dataExtracts.userData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDerivedHoldingSummaryKey(
  options?: Parameters<typeof client.derived.holdingSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/holdingSummary', keyArgs] as const
}

export function useGetDerivedHoldingSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.derived.holdingSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDerivedHoldingSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.derived.holdingSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDerivedHoldingSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.derived.holdingSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDerivedHoldingSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.derived.holdingSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDerivedNetworthKey(
  options?: Parameters<typeof client.derived.networth.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/networth', keyArgs] as const
}

export function useGetDerivedNetworth<
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.derived.networth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDerivedNetworthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.derived.networth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDerivedNetworth<
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.derived.networth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDerivedNetworthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.derived.networth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDerivedTransactionSummaryKey(
  options: Parameters<typeof client.derived.transactionSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/transactionSummary', keyArgs] as const
}

export function useGetDerivedTransactionSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.derived.transactionSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDerivedTransactionSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.derived.transactionSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDerivedTransactionSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.derived.transactionSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDerivedTransactionSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.derived.transactionSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function useGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsDocumentIdKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{documentId}', params] as const
}

export function useGetDocumentsDocumentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDocumentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDocumentsDocumentIdKey() {
  return ['documents', '/documents/{documentId}', 'DELETE'] as const
}

export function useDeleteDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHoldingsKey(options?: Parameters<typeof client.holdings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['holdings', '/holdings', keyArgs] as const
}

export function useGetHoldings<
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHoldings<
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHoldingsAssetClassificationListKey() {
  return ['holdings', '/holdings/assetClassificationList'] as const
}

export function useGetHoldingsAssetClassificationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsAssetClassificationListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.assetClassificationList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHoldingsAssetClassificationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsAssetClassificationListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.assetClassificationList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHoldingsHoldingTypeListKey() {
  return ['holdings', '/holdings/holdingTypeList'] as const
}

export function useGetHoldingsHoldingTypeList<
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsHoldingTypeListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.holdingTypeList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHoldingsHoldingTypeList<
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsHoldingTypeListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.holdingTypeList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHoldingsSecuritiesKey(
  options?: Parameters<typeof client.holdings.securities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['holdings', '/holdings/securities', keyArgs] as const
}

export function useGetHoldingsSecurities<
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.holdings.securities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.securities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsSecuritiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.holdings.securities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.securities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHoldingsSecurities<
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.holdings.securities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.holdings.securities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoldingsSecuritiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.holdings.securities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.holdings.securities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProviderAccountsKey(
  options?: Parameters<typeof client.providerAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts', keyArgs] as const
}

export function useGetProviderAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providerAccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providerAccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviderAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providerAccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providerAccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProviderAccountsKey() {
  return ['providerAccounts', '/providerAccounts', 'PUT'] as const
}

export function usePutProviderAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.providerAccounts.put>[0]
      options: Parameters<typeof client.providerAccounts.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProviderAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.providerAccounts.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.providerAccounts.put>[0]
        options: Parameters<typeof client.providerAccounts.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.providerAccounts.put>[0]
            options: Parameters<typeof client.providerAccounts.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.providerAccounts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProviderAccountsProfileKey(
  options?: Parameters<typeof client.providerAccounts.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts/profile', keyArgs] as const
}

export function useGetProviderAccountsProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providerAccounts.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderAccountsProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providerAccounts.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviderAccountsProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providerAccounts.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderAccountsProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providerAccounts.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProviderAccountsProviderAccountIdKey(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts/{providerAccountId}', params, keyArgs] as const
}

export function useGetProviderAccountsProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderAccountsProviderAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providerAccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviderAccountsProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderAccountsProviderAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providerAccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProviderAccountsProviderAccountIdKey() {
  return ['providerAccounts', '/providerAccounts/{providerAccountId}', 'DELETE'] as const
}

export function useDeleteProviderAccountsProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProviderAccountsProviderAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.providerAccounts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProviderAccountsProviderAccountIdPreferencesKey() {
  return ['providerAccounts', '/providerAccounts/{providerAccountId}/preferences', 'PUT'] as const
}

export function usePutProviderAccountsProviderAccountIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
        options?: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProviderAccountsProviderAccountIdPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
        options?: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.providerAccounts>['preferences']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .providerAccounts(params)
          .preferences.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvidersKey(options?: Parameters<typeof client.providers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers', keyArgs] as const
}

export function useGetProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersCountKey(
  options?: Parameters<typeof client.providers.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/count', keyArgs] as const
}

export function useGetProvidersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderIdKey(params: Parameters<typeof client.providers>[0]) {
  return ['providers', '/providers/{providerId}', params] as const
}

export function useGetProvidersProviderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatementsKey(options?: Parameters<typeof client.statements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statements', '/statements', keyArgs] as const
}

export function useGetStatements<
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatements<
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransactionsKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function useGetTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransactionsCategoriesKey() {
  return ['transactions', '/transactions/categories'] as const
}

export function useGetTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTransactionsCategoriesKey() {
  return ['transactions', '/transactions/categories', 'PUT'] as const
}

export function usePutTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.categories.put>[0]
      options?: Parameters<typeof client.transactions.categories.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTransactionsCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.categories.put>[0]
        options?: Parameters<typeof client.transactions.categories.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.categories.put>[0]
            options?: Parameters<typeof client.transactions.categories.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionsCategoriesKey() {
  return ['transactions', '/transactions/categories', 'POST'] as const
}

export function usePostTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.categories.post>[0]
      options?: Parameters<typeof client.transactions.categories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.categories.post>[0]
        options?: Parameters<typeof client.transactions.categories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.categories.post>[0]
            options?: Parameters<typeof client.transactions.categories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionsCategoriesRulesKey() {
  return ['transactions', '/transactions/categories/rules'] as const
}

export function useGetTransactionsCategoriesRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.categories.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCategoriesRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.categories.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionsCategoriesRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.categories.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCategoriesRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.categories.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTransactionsCategoriesRulesKey() {
  return ['transactions', '/transactions/categories/rules', 'POST'] as const
}

export function usePostTransactionsCategoriesRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.transactions.categories.rules.post>[0]
      options?: Parameters<typeof client.transactions.categories.rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsCategoriesRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.transactions.categories.rules.post>[0]
        options?: Parameters<typeof client.transactions.categories.rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.transactions.categories.rules.post>[0]
            options?: Parameters<typeof client.transactions.categories.rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.categories.rules.post(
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

export function getPutTransactionsCategoriesRulesRuleIdKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'PUT'] as const
}

export function usePutTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions.categories.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTransactionsCategoriesRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.categories
          .rules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionsCategoriesRulesRuleIdKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'POST'] as const
}

export function usePostTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions.categories.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
        options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsCategoriesRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
        options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
            options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.categories
          .rules(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTransactionsCategoriesRulesRuleIdKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions.categories.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTransactionsCategoriesRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.transactions.categories.rules>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.categories
          .rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionsCategoriesTxnRulesKey() {
  return ['transactions', '/transactions/categories/txnRules'] as const
}

export function useGetTransactionsCategoriesTxnRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCategoriesTxnRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.categories.txnRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionsCategoriesTxnRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCategoriesTxnRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.categories.txnRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTransactionsCategoriesCategoryIdKey() {
  return ['transactions', '/transactions/categories/{categoryId}', 'DELETE'] as const
}

export function useDeleteTransactionsCategoriesCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions.categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTransactionsCategoriesCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions
          .categories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionsCountKey(
  options?: Parameters<typeof client.transactions.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/count', keyArgs] as const
}

export function useGetTransactionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTransactionsTransactionIdKey() {
  return ['transactions', '/transactions/{transactionId}', 'PUT'] as const
}

export function usePutTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTransactionsTransactionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserKey() {
  return ['user', '/user'] as const
}

export function useGetUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserKey() {
  return ['user', '/user', 'PUT'] as const
}

export function usePutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.user.put>[0]; options?: Parameters<typeof client.user.put>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.put>[0]
        options?: Parameters<typeof client.user.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.put>[0]
            options?: Parameters<typeof client.user.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserAccessTokensKey(
  options: Parameters<typeof client.user.accessTokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/accessTokens', keyArgs] as const
}

export function useGetUserAccessTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user.accessTokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccessTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.accessTokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccessTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user.accessTokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccessTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.accessTokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserLogoutKey() {
  return ['user', '/user/logout', 'POST'] as const
}

export function usePostUserLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.user.logout.post>[0]
      options?: Parameters<typeof client.user.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.user.logout.post>[0]
        options?: Parameters<typeof client.user.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.user.logout.post>[0]
            options?: Parameters<typeof client.user.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserRegisterKey() {
  return ['user', '/user/register', 'POST'] as const
}

export function usePostUserRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.user.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.register.post>[0]
      options?: Parameters<typeof client.user.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.register.post>[0]
        options?: Parameters<typeof client.user.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.register.post>[0]
            options?: Parameters<typeof client.user.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserSamlLoginKey() {
  return ['user', '/user/samlLogin', 'POST'] as const
}

export function usePostUserSamlLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.user.samlLogin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.samlLogin.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.user.samlLogin.post>[0]
      options: Parameters<typeof client.user.samlLogin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSamlLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.samlLogin.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.user.samlLogin.post>[0]
        options: Parameters<typeof client.user.samlLogin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.user.samlLogin.post>[0]
            options: Parameters<typeof client.user.samlLogin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.samlLogin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserUnregisterKey() {
  return ['user', '/user/unregister', 'DELETE'] as const
}

export function useDeleteUserUnregister<
  TError = Exclude<Awaited<ReturnType<typeof client.user.unregister.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.unregister.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.user.unregister.delete>[0]
      options?: Parameters<typeof client.user.unregister.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserUnregisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.unregister.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.user.unregister.delete>[0]
        options?: Parameters<typeof client.user.unregister.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.user.unregister.delete>[0]
            options?: Parameters<typeof client.user.unregister.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.unregister.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerificationKey(options?: Parameters<typeof client.verification.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verification', '/verification', keyArgs] as const
}

export function useGetVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verification.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerificationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verification.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerificationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVerificationKey() {
  return ['verification', '/verification', 'PUT'] as const
}

export function usePutVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verification.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verification.put>[0]
      options?: Parameters<typeof client.verification.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verification.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verification.put>[0]
        options?: Parameters<typeof client.verification.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verification.put>[0]
            options?: Parameters<typeof client.verification.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.verification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerificationKey() {
  return ['verification', '/verification', 'POST'] as const
}

export function usePostVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verification.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verification.post>[0]
      options?: Parameters<typeof client.verification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verification.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verification.post>[0]
        options?: Parameters<typeof client.verification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verification.post>[0]
            options?: Parameters<typeof client.verification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerifyAccountProviderAccountIdKey() {
  return ['verifyAccount', '/verifyAccount/{providerAccountId}', 'POST'] as const
}

export function usePostVerifyAccountProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifyAccount>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
        options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerifyAccountProviderAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
        options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
            options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifyAccount(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
