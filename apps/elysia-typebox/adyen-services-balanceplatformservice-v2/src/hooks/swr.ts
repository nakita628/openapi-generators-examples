import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountHoldersKey() {
  return ['accountHolders'] as const
}

export function getBalanceAccountsKey() {
  return ['balanceAccounts'] as const
}

export function getBalancePlatformsKey() {
  return ['balancePlatforms'] as const
}

export function getCardordersKey() {
  return ['cardorders'] as const
}

export function getGrantAccountsKey() {
  return ['grantAccounts'] as const
}

export function getGrantOffersKey() {
  return ['grantOffers'] as const
}

export function getMandatesKey() {
  return ['mandates'] as const
}

export function getNetworkTokensKey() {
  return ['networkTokens'] as const
}

export function getPaymentInstrumentGroupsKey() {
  return ['paymentInstrumentGroups'] as const
}

export function getPaymentInstrumentsKey() {
  return ['paymentInstruments'] as const
}

export function getPinsKey() {
  return ['pins'] as const
}

export function getPublicKeyKey() {
  return ['publicKey'] as const
}

export function getRegisteredDevicesKey() {
  return ['registeredDevices'] as const
}

export function getScaAssociationsKey() {
  return ['scaAssociations'] as const
}

export function getScaDevicesKey() {
  return ['scaDevices'] as const
}

export function getTransactionRulesKey() {
  return ['transactionRules'] as const
}

export function getTransferRoutesKey() {
  return ['transferRoutes'] as const
}

export function getValidateBankAccountIdentificationKey() {
  return ['validateBankAccountIdentification'] as const
}

export function getPostAccountHoldersKey() {
  return ['accountHolders', '/accountHolders', 'POST'] as const
}

export function usePostAccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accountHolders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accountHolders.post>[0]
      options?: Parameters<typeof client.accountHolders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountHoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accountHolders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accountHolders.post>[0]
        options?: Parameters<typeof client.accountHolders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accountHolders.post>[0]
            options?: Parameters<typeof client.accountHolders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accountHolders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountHoldersIdKey(params: Parameters<typeof client.accountHolders>[0]) {
  return ['accountHolders', '/accountHolders/{id}', params] as const
}

export function useGetAccountHoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accountHolders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accountHolders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountHoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accountHolders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accountHolders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountHoldersIdKey() {
  return ['accountHolders', '/accountHolders/{id}', 'PATCH'] as const
}

export function usePatchAccountHoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accountHolders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accountHolders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountHoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accountHolders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accountHolders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accountHolders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accountHolders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accountHolders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountHoldersIdBalanceAccountsKey(
  params: Parameters<typeof client.accountHolders>[0],
  options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/balanceAccounts', params, keyArgs] as const
}

export function useGetAccountHoldersIdBalanceAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdBalanceAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accountHolders(params)
          .balanceAccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountHoldersIdBalanceAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdBalanceAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accountHolders(params)
          .balanceAccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountHoldersIdTaxFormsKey(
  params: Parameters<typeof client.accountHolders>[0],
  options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/taxForms', params, keyArgs] as const
}

export function useGetAccountHoldersIdTaxForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdTaxFormsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accountHolders(params).taxForms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountHoldersIdTaxForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdTaxFormsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accountHolders(params).taxForms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountHoldersIdTransactionRulesKey(
  params: Parameters<typeof client.accountHolders>[0],
) {
  return ['accountHolders', '/accountHolders/{id}/transactionRules', params] as const
}

export function useGetAccountHoldersIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accountHolders>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accountHolders(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountHoldersIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accountHolders>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accountHolders(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalanceAccountsKey() {
  return ['balanceAccounts', '/balanceAccounts', 'POST'] as const
}

export function usePostBalanceAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceAccounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.balanceAccounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.balanceAccounts.post>[0]
      options?: Parameters<typeof client.balanceAccounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.balanceAccounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.balanceAccounts.post>[0]
        options?: Parameters<typeof client.balanceAccounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.balanceAccounts.post>[0]
            options?: Parameters<typeof client.balanceAccounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.balanceAccounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdSweepsKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/sweeps', params, keyArgs] as const
}

export function useGetBalanceAccountsBalanceAccountIdSweeps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdSweepsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceAccounts(params).sweeps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdSweeps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdSweepsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceAccounts(params).sweeps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalanceAccountsBalanceAccountIdSweepsKey() {
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/sweeps', 'POST'] as const
}

export function usePostBalanceAccountsBalanceAccountIdSweeps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceAccountsBalanceAccountIdSweepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[0]
            options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdSweepsSweepIdKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    params,
    params2,
  ] as const
}

export function useGetBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdSweepsSweepIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdSweepsSweepIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    'DELETE',
  ] as const
}

export function useDeleteBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    'PATCH',
  ] as const
}

export function usePatchBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsIdKey(params: Parameters<typeof client.balanceAccounts>[0]) {
  return ['balanceAccounts', '/balanceAccounts/{id}', params] as const
}

export function useGetBalanceAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceAccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceAccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchBalanceAccountsIdKey() {
  return ['balanceAccounts', '/balanceAccounts/{id}', 'PATCH'] as const
}

export function usePatchBalanceAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBalanceAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.balanceAccounts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsIdPaymentInstrumentsKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balanceAccounts', '/balanceAccounts/{id}/paymentInstruments', params, keyArgs] as const
}

export function useGetBalanceAccountsIdPaymentInstruments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdPaymentInstrumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .paymentInstruments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsIdPaymentInstruments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdPaymentInstrumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .paymentInstruments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceAccountsIdTransactionRulesKey(
  params: Parameters<typeof client.balanceAccounts>[0],
) {
  return ['balanceAccounts', '/balanceAccounts/{id}/transactionRules', params] as const
}

export function useGetBalanceAccountsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalancePlatformsIdKey(params: Parameters<typeof client.balancePlatforms>[0]) {
  return ['balancePlatforms', '/balancePlatforms/{id}', params] as const
}

export function useGetBalancePlatformsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balancePlatforms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balancePlatforms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalancePlatformsIdAccountHoldersKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balancePlatforms', '/balancePlatforms/{id}/accountHolders', params, keyArgs] as const
}

export function useGetBalancePlatformsIdAccountHolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdAccountHoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .accountHolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsIdAccountHolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdAccountHoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .accountHolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalancePlatformsIdTransactionRulesKey(
  params: Parameters<typeof client.balancePlatforms>[0],
) {
  return ['balancePlatforms', '/balancePlatforms/{id}/transactionRules', params] as const
}

export function useGetBalancePlatformsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardordersKey(options?: Parameters<typeof client.cardorders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cardorders', '/cardorders', keyArgs] as const
}

export function useGetCardorders<
  TError = Exclude<Awaited<ReturnType<typeof client.cardorders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cardorders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardordersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cardorders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardorders<
  TError = Exclude<Awaited<ReturnType<typeof client.cardorders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cardorders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardordersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cardorders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardordersIdItemsKey(
  params: Parameters<typeof client.cardorders>[0],
  options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cardorders', '/cardorders/{id}/items', params, keyArgs] as const
}

export function useGetCardordersIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cardorders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardordersIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cardorders(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardordersIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cardorders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardordersIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cardorders(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGrantAccountsIdKey(params: Parameters<typeof client.grantAccounts>[0]) {
  return ['grantAccounts', '/grantAccounts/{id}', params] as const
}

export function useGetGrantAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGrantAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grantAccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGrantAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGrantAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grantAccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGrantOffersKey(options: Parameters<typeof client.grantOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grantOffers', '/grantOffers', keyArgs] as const
}

export function useGetGrantOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.grantOffers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGrantOffersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grantOffers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGrantOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.grantOffers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGrantOffersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grantOffers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGrantOffersGrantOfferIdKey(params: Parameters<typeof client.grantOffers>[0]) {
  return ['grantOffers', '/grantOffers/{grantOfferId}', params] as const
}

export function useGetGrantOffersGrantOfferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGrantOffersGrantOfferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grantOffers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGrantOffersGrantOfferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGrantOffersGrantOfferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grantOffers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworkTokensNetworkTokenIdKey(
  params: Parameters<typeof client.networkTokens>[0],
) {
  return ['networkTokens', '/networkTokens/{networkTokenId}', params] as const
}

export function useGetNetworkTokensNetworkTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networkTokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networkTokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworkTokensNetworkTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networkTokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworkTokensNetworkTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networkTokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networkTokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworkTokensNetworkTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networkTokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchNetworkTokensNetworkTokenIdKey() {
  return ['networkTokens', '/networkTokens/{networkTokenId}', 'PATCH'] as const
}

export function usePatchNetworkTokensNetworkTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networkTokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networkTokens>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.networkTokens>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNetworkTokensNetworkTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networkTokens>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.networkTokens>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networkTokens>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.networkTokens>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networkTokens(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentInstrumentGroupsKey() {
  return ['paymentInstrumentGroups', '/paymentInstrumentGroups', 'POST'] as const
}

export function usePostPaymentInstrumentGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentInstrumentGroups.post>[0]
      options?: Parameters<typeof client.paymentInstrumentGroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInstrumentGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentInstrumentGroups.post>[0]
        options?: Parameters<typeof client.paymentInstrumentGroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentInstrumentGroups.post>[0]
            options?: Parameters<typeof client.paymentInstrumentGroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentInstrumentGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentInstrumentGroupsIdKey(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
) {
  return ['paymentInstrumentGroups', '/paymentInstrumentGroups/{id}', params] as const
}

export function useGetPaymentInstrumentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstrumentGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentInstrumentGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstrumentGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentInstrumentGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentInstrumentGroupsIdTransactionRulesKey(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
) {
  return [
    'paymentInstrumentGroups',
    '/paymentInstrumentGroups/{id}/transactionRules',
    params,
  ] as const
}

export function useGetPaymentInstrumentGroupsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentGroupsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstrumentGroups(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentGroupsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentGroupsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstrumentGroups(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentInstrumentsKey() {
  return ['paymentInstruments', '/paymentInstruments', 'POST'] as const
}

export function usePostPaymentInstruments<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstruments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentInstruments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentInstruments.post>[0]
      options?: Parameters<typeof client.paymentInstruments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInstrumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.paymentInstruments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentInstruments.post>[0]
        options?: Parameters<typeof client.paymentInstruments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentInstruments.post>[0]
            options?: Parameters<typeof client.paymentInstruments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentInstruments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentInstrumentsRevealKey() {
  return ['paymentInstruments', '/paymentInstruments/reveal', 'POST'] as const
}

export function usePostPaymentInstrumentsReveal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentInstruments.reveal.post>[0]
      options?: Parameters<typeof client.paymentInstruments.reveal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInstrumentsRevealKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentInstruments.reveal.post>[0]
        options?: Parameters<typeof client.paymentInstruments.reveal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentInstruments.reveal.post>[0]
            options?: Parameters<typeof client.paymentInstruments.reveal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentInstruments.reveal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentInstrumentsIdKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}', params] as const
}

export function useGetPaymentInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentInstruments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentInstruments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPaymentInstrumentsIdKey() {
  return ['paymentInstruments', '/paymentInstruments/{id}', 'PATCH'] as const
}

export function usePatchPaymentInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPaymentInstrumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentInstruments(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentInstrumentsIdNetworkTokenActivationDataKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{id}/networkTokenActivationData',
    params,
  ] as const
}

export function useGetPaymentInstrumentsIdNetworkTokenActivationData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdNetworkTokenActivationDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .networkTokenActivationData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentsIdNetworkTokenActivationData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdNetworkTokenActivationDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .networkTokenActivationData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentInstrumentsIdNetworkTokenActivationDataKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{id}/networkTokenActivationData',
    'POST',
  ] as const
}

export function usePostPaymentInstrumentsIdNetworkTokenActivationData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInstrumentsIdNetworkTokenActivationDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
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
              ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .paymentInstruments(params)
          .networkTokenActivationData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentInstrumentsIdNetworkTokensKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/networkTokens', params] as const
}

export function useGetPaymentInstrumentsIdNetworkTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdNetworkTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .networkTokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentsIdNetworkTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdNetworkTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .networkTokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentInstrumentsIdRevealKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/reveal', params] as const
}

export function useGetPaymentInstrumentsIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['reveal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdRevealKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentInstruments(params).reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentsIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['reveal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdRevealKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentInstruments(params).reveal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentInstrumentsIdTransactionRulesKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/transactionRules', params] as const
}

export function useGetPaymentInstrumentsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentsIdTransactionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsIdTransactionRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .transactionRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPinsChangeKey() {
  return ['pins', '/pins/change', 'POST'] as const
}

export function usePostPinsChange<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.change.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.change.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pins.change.post>[0]
      options?: Parameters<typeof client.pins.change.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsChangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pins.change.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pins.change.post>[0]
        options?: Parameters<typeof client.pins.change.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pins.change.post>[0]
            options?: Parameters<typeof client.pins.change.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins.change.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsRevealKey() {
  return ['pins', '/pins/reveal', 'POST'] as const
}

export function usePostPinsReveal<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.reveal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.reveal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pins.reveal.post>[0]
      options?: Parameters<typeof client.pins.reveal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsRevealKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pins.reveal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pins.reveal.post>[0]
        options?: Parameters<typeof client.pins.reveal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pins.reveal.post>[0]
            options?: Parameters<typeof client.pins.reveal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins.reveal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicKeyKey(options?: Parameters<typeof client.publicKey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publicKey', '/publicKey', keyArgs] as const
}

export function useGetPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.publicKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.publicKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.publicKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.publicKey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.publicKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.publicKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegisteredDevicesKey(
  options: Parameters<typeof client.registeredDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registeredDevices', '/registeredDevices', keyArgs] as const
}

export function useGetRegisteredDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registeredDevices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.registeredDevices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegisteredDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registeredDevices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registeredDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegisteredDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registeredDevices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.registeredDevices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegisteredDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registeredDevices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registeredDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegisteredDevicesKey() {
  return ['registeredDevices', '/registeredDevices', 'POST'] as const
}

export function usePostRegisteredDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registeredDevices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.registeredDevices.post>[0]
      options?: Parameters<typeof client.registeredDevices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisteredDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registeredDevices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.registeredDevices.post>[0]
        options?: Parameters<typeof client.registeredDevices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.registeredDevices.post>[0]
            options?: Parameters<typeof client.registeredDevices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.registeredDevices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegisteredDevicesDeviceIdAssociationsKey() {
  return ['registeredDevices', '/registeredDevices/{deviceId}/associations', 'POST'] as const
}

export function usePostRegisteredDevicesDeviceIdAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registeredDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisteredDevicesDeviceIdAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.registeredDevices>['associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .registeredDevices(params)
          .associations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRegisteredDevicesDeviceIdAssociationsKey() {
  return ['registeredDevices', '/registeredDevices/{deviceId}/associations', 'PATCH'] as const
}

export function usePatchRegisteredDevicesDeviceIdAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registeredDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.registeredDevices>['associations']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRegisteredDevicesDeviceIdAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.registeredDevices>['associations']['patch']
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
              ReturnType<typeof client.registeredDevices>['associations']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.registeredDevices>['associations']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .registeredDevices(params)
          .associations.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRegisteredDevicesIdKey() {
  return ['registeredDevices', '/registeredDevices/{id}', 'DELETE'] as const
}

export function useDeleteRegisteredDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registeredDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRegisteredDevicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registeredDevices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRegisteredDevicesIdKey() {
  return ['registeredDevices', '/registeredDevices/{id}', 'PATCH'] as const
}

export function usePatchRegisteredDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registeredDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRegisteredDevicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registeredDevices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionRulesKey() {
  return ['transactionRules', '/transactionRules', 'POST'] as const
}

export function usePostTransactionRules<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionRules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactionRules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactionRules.post>[0]
      options?: Parameters<typeof client.transactionRules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transactionRules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactionRules.post>[0]
        options?: Parameters<typeof client.transactionRules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactionRules.post>[0]
            options?: Parameters<typeof client.transactionRules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactionRules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionRulesTransactionRuleIdKey(
  params: Parameters<typeof client.transactionRules>[0],
) {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', params] as const
}

export function useGetTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactionRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transactionRules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionRulesTransactionRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionRules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactionRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transactionRules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionRulesTransactionRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionRules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTransactionRulesTransactionRuleIdKey() {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', 'DELETE'] as const
}

export function useDeleteTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactionRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTransactionRulesTransactionRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactionRules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTransactionRulesTransactionRuleIdKey() {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', 'PATCH'] as const
}

export function usePatchTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactionRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transactionRules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.transactionRules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTransactionRulesTransactionRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transactionRules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.transactionRules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.transactionRules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.transactionRules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactionRules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRoutesCalculateKey() {
  return ['transferRoutes', '/transferRoutes/calculate', 'POST'] as const
}

export function usePostTransferRoutesCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transferRoutes.calculate.post>[0]
      options?: Parameters<typeof client.transferRoutes.calculate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRoutesCalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transferRoutes.calculate.post>[0]
        options?: Parameters<typeof client.transferRoutes.calculate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transferRoutes.calculate.post>[0]
            options?: Parameters<typeof client.transferRoutes.calculate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transferRoutes.calculate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostValidateBankAccountIdentificationKey() {
  return [
    'validateBankAccountIdentification',
    '/validateBankAccountIdentification',
    'POST',
  ] as const
}

export function usePostValidateBankAccountIdentification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.validateBankAccountIdentification.post>[0]
      options?: Parameters<typeof client.validateBankAccountIdentification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostValidateBankAccountIdentificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.validateBankAccountIdentification.post>[0]
        options?: Parameters<typeof client.validateBankAccountIdentification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.validateBankAccountIdentification.post>[0]
            options?: Parameters<typeof client.validateBankAccountIdentification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.validateBankAccountIdentification.post(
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

export function getGetAccountHoldersIdTaxFormSummaryKey(
  params: Parameters<typeof client.accountHolders>[0],
  options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/taxFormSummary', params, keyArgs] as const
}

export function useGetAccountHoldersIdTaxFormSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdTaxFormSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accountHolders(params)
          .taxFormSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountHoldersIdTaxFormSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountHoldersIdTaxFormSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accountHolders(params)
          .taxFormSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdPayoutSchedulesKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules',
    params,
    keyArgs,
  ] as const
}

export function useGetBalanceAccountsBalanceAccountIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdPayoutSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdPayoutSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalanceAccountsBalanceAccountIdPayoutSchedulesKey() {
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/payoutSchedules', 'POST'] as const
}

export function usePostBalanceAccountsBalanceAccountIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceAccountsBalanceAccountIdPayoutSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']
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
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    params,
    params2,
  ] as const
}

export function useGetBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    'DELETE',
  ] as const
}

export function useDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    'PATCH',
  ] as const
}

export function usePatchBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}/executions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsKey(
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
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules(params2)
          .executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsKey(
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
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .payoutSchedules(params2)
          .executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdRecurringTopUpsKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps',
    params,
    keyArgs,
  ] as const
}

export function useGetBalanceAccountsBalanceAccountIdRecurringTopUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdRecurringTopUpsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .recurringTopUps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdRecurringTopUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdRecurringTopUpsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .recurringTopUps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalanceAccountsBalanceAccountIdRecurringTopUpsKey() {
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/recurringTopUps', 'POST'] as const
}

export function usePostBalanceAccountsBalanceAccountIdRecurringTopUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceAccountsBalanceAccountIdRecurringTopUpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']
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
              ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .recurringTopUps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps/{topUpId}',
    'DELETE',
  ] as const
}

export function useDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .recurringTopUps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps/{topUpId}',
    'PATCH',
  ] as const
}

export function usePatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .recurringTopUps(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}/executions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsKey(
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
            ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps(params2)
          .executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsKey(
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
            ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .sweeps(params2)
          .executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceAccountsIdTransferLimitsKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balanceAccounts', '/balanceAccounts/{id}/transferLimits', params, keyArgs] as const
}

export function useGetBalanceAccountsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransferLimitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransferLimitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalanceAccountsIdTransferLimitsKey() {
  return ['balanceAccounts', '/balanceAccounts/{id}/transferLimits', 'POST'] as const
}

export function usePostBalanceAccountsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceAccountsIdTransferLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['transferLimits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBalanceAccountsIdTransferLimitsApproveKey() {
  return ['balanceAccounts', '/balanceAccounts/{id}/transferLimits/approve', 'POST'] as const
}

export function usePostBalanceAccountsIdTransferLimitsApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceAccountsIdTransferLimitsApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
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
              ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits.approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalanceAccountsIdTransferLimitsCurrentKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<
    ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/current',
    params,
    keyArgs,
  ] as const
}

export function useGetBalanceAccountsIdTransferLimitsCurrent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransferLimitsCurrentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsIdTransferLimitsCurrent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransferLimitsCurrentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceAccountsIdTransferLimitsTransferLimitIdKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
    params,
    params2,
  ] as const
}

export function useGetBalanceAccountsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransferLimitsTransferLimitIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceAccountsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceAccountsIdTransferLimitsTransferLimitIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
    'DELETE',
  ] as const
}

export function useDeleteBalanceAccountsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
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
              ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balanceAccounts(params)
          .transferLimits(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalancePlatformsBalancePlatformIdPayoutSchedulesKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/payoutSchedules',
    params,
    keyArgs,
  ] as const
}

export function useGetBalancePlatformsBalancePlatformIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdPayoutSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .payoutSchedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsBalancePlatformIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdPayoutSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .payoutSchedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalancePlatformsBalancePlatformIdPayoutSchedulesIdKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/payoutSchedules/{id}',
    params,
    params2,
  ] as const
}

export function useGetBalancePlatformsBalancePlatformIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdPayoutSchedulesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .payoutSchedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsBalancePlatformIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdPayoutSchedulesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .payoutSchedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    params,
    params2,
  ] as const
}

export function useGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    'POST',
  ] as const
}

export function usePostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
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
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey(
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
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey(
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
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    'DELETE',
  ] as const
}

export function useDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    'PATCH',
  ] as const
}

export function usePatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balancePlatforms(params)
          .webhooks(params2)
          .settings(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalancePlatformsIdTransferLimitsKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balancePlatforms', '/balancePlatforms/{id}/transferLimits', params, keyArgs] as const
}

export function useGetBalancePlatformsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdTransferLimitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transferLimits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdTransferLimitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transferLimits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalancePlatformsIdTransferLimitsKey() {
  return ['balancePlatforms', '/balancePlatforms/{id}/transferLimits', 'POST'] as const
}

export function usePostBalancePlatformsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.balancePlatforms>['transferLimits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalancePlatformsIdTransferLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.balancePlatforms>['transferLimits']['post']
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
              ReturnType<typeof client.balancePlatforms>['transferLimits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balancePlatforms>['transferLimits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transferLimits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBalancePlatformsIdTransferLimitsTransferLimitIdKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    params,
    params2,
  ] as const
}

export function useGetBalancePlatformsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdTransferLimitsTransferLimitIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transferLimits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalancePlatformsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalancePlatformsIdTransferLimitsTransferLimitIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transferLimits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    'DELETE',
  ] as const
}

export function useDeleteBalancePlatformsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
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
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .balancePlatforms(params)
          .transferLimits(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMandatesKey(options?: Parameters<typeof client.mandates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mandates', '/mandates', keyArgs] as const
}

export function useGetMandates<
  TError = Exclude<Awaited<ReturnType<typeof client.mandates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mandates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMandatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mandates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMandates<
  TError = Exclude<Awaited<ReturnType<typeof client.mandates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mandates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMandatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mandates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMandatesMandateIdKey(params: Parameters<typeof client.mandates>[0]) {
  return ['mandates', '/mandates/{mandateId}', params] as const
}

export function useGetMandatesMandateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mandates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMandatesMandateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mandates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMandatesMandateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mandates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMandatesMandateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mandates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMandatesMandateIdKey() {
  return ['mandates', '/mandates/{mandateId}', 'PATCH'] as const
}

export function usePatchMandatesMandateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.mandates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mandates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.mandates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMandatesMandateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mandates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.mandates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mandates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.mandates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mandates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMandatesMandateIdCancelKey() {
  return ['mandates', '/mandates/{mandateId}/cancel', 'POST'] as const
}

export function usePostMandatesMandateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mandates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMandatesMandateIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mandates(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    params,
  ] as const
}

export function useGetPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .authorisedCardUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .paymentInstruments(params)
          .authorisedCardUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    'POST',
  ] as const
}

export function usePostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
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
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .paymentInstruments(params)
          .authorisedCardUsers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    'DELETE',
  ] as const
}

export function useDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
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
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .paymentInstruments(params)
          .authorisedCardUsers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    'PATCH',
  ] as const
}

export function usePatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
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
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .paymentInstruments(params)
          .authorisedCardUsers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScaAssociationsKey(
  options: Parameters<typeof client.scaAssociations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scaAssociations', '/scaAssociations', keyArgs] as const
}

export function useGetScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.scaAssociations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScaAssociationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scaAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.scaAssociations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScaAssociationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scaAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteScaAssociationsKey() {
  return ['scaAssociations', '/scaAssociations', 'DELETE'] as const
}

export function useDeleteScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scaAssociations.delete>[0]
      options: Parameters<typeof client.scaAssociations.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScaAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scaAssociations.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scaAssociations.delete>[0]
        options: Parameters<typeof client.scaAssociations.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scaAssociations.delete>[0]
            options: Parameters<typeof client.scaAssociations.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.scaAssociations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchScaAssociationsKey() {
  return ['scaAssociations', '/scaAssociations', 'PATCH'] as const
}

export function usePatchScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scaAssociations.patch>[0]
      options: Parameters<typeof client.scaAssociations.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchScaAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scaAssociations.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scaAssociations.patch>[0]
        options: Parameters<typeof client.scaAssociations.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scaAssociations.patch>[0]
            options: Parameters<typeof client.scaAssociations.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.scaAssociations.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScaDevicesKey() {
  return ['scaDevices', '/scaDevices', 'POST'] as const
}

export function usePostScaDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.scaDevices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scaDevices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scaDevices.post>[0]
      options?: Parameters<typeof client.scaDevices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScaDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scaDevices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scaDevices.post>[0]
        options?: Parameters<typeof client.scaDevices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scaDevices.post>[0]
            options?: Parameters<typeof client.scaDevices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scaDevices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScaDevicesDeviceIdKey() {
  return ['scaDevices', '/scaDevices/{deviceId}', 'DELETE'] as const
}

export function useDeleteScaDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scaDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScaDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scaDevices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchScaDevicesDeviceIdKey() {
  return ['scaDevices', '/scaDevices/{deviceId}', 'PATCH'] as const
}

export function usePatchScaDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scaDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scaDevices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scaDevices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchScaDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scaDevices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scaDevices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scaDevices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.scaDevices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scaDevices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScaDevicesDeviceIdScaAssociationsKey() {
  return ['scaDevices', '/scaDevices/{deviceId}/scaAssociations', 'POST'] as const
}

export function usePostScaDevicesDeviceIdScaAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scaDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScaDevicesDeviceIdScaAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scaDevices(params)
          .scaAssociations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
