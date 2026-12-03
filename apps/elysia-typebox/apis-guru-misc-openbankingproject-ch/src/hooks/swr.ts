import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1AccountsKey(options: Parameters<typeof client.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function useGetV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountsAccountIdKey(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account-id}', params, keyArgs] as const
}

export function useGetV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountsAccountIdBalancesKey(
  params: Parameters<typeof client.v1.accounts>[0],
) {
  return ['v1', '/v1/accounts/{account-id}/balances', params] as const
}

export function useGetV1AccountsAccountIdBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdBalancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountIdBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdBalancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountsAccountIdTransactionsKey(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account-id}/transactions', params, keyArgs] as const
}

export function useGetV1AccountsAccountIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountsAccountIdTransactionsTransactionIdKey(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
) {
  return ['v1', '/v1/accounts/{account-id}/transactions/{transactionId}', params, params2] as const
}

export function useGetV1AccountsAccountIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdTransactionsTransactionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .accounts(params)
          .transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountIdTransactionsTransactionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .accounts(params)
          .transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConsentsKey() {
  return ['v1', '/v1/consents', 'POST'] as const
}

export function usePostV1Consents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.consents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.consents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.consents.post>[0]
      options: Parameters<typeof client.v1.consents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.consents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.consents.post>[0]
        options: Parameters<typeof client.v1.consents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.consents.post>[0]
            options: Parameters<typeof client.v1.consents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.consents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConsentsConsentIdKey(params: Parameters<typeof client.v1.consents>[0]) {
  return ['v1', '/v1/consents/{consentId}', params] as const
}

export function useGetV1ConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.consents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.consents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ConsentsConsentIdKey() {
  return ['v1', '/v1/consents/{consentId}', 'DELETE'] as const
}

export function useDeleteV1ConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.consents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConsentsConsentIdAuthorisationsKey(
  params: Parameters<typeof client.v1.consents>[0],
) {
  return ['v1', '/v1/consents/{consentId}/authorisations', params] as const
}

export function useGetV1ConsentsConsentIdAuthorisations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdAuthorisationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.consents(params).authorisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConsentsConsentIdAuthorisations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdAuthorisationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.consents(params).authorisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConsentsConsentIdAuthorisationsKey() {
  return ['v1', '/v1/consents/{consentId}/authorisations', 'POST'] as const
}

export function usePostV1ConsentsConsentIdAuthorisations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConsentsConsentIdAuthorisationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .consents(params)
          .authorisations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConsentsConsentIdAuthorisationsAuthorisationIdKey(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
) {
  return [
    'v1',
    '/v1/consents/{consentId}/authorisations/{authorisationId}',
    params,
    params2,
  ] as const
}

export function useGetV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdAuthorisationsAuthorisationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .consents(params)
          .authorisations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdAuthorisationsAuthorisationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .consents(params)
          .authorisations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdKey() {
  return ['v1', '/v1/consents/{consentId}/authorisations/{authorisationId}', 'PUT'] as const
}

export function usePutV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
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
              ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .consents(params)
          .authorisations(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConsentsConsentIdStatusKey(
  params: Parameters<typeof client.v1.consents>[0],
) {
  return ['v1', '/v1/consents/{consentId}/status', params] as const
}

export function useGetV1ConsentsConsentIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.consents(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConsentsConsentIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConsentsConsentIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.consents(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FundsConfirmationsKey() {
  return ['v1', '/v1/funds-confirmations', 'POST'] as const
}

export function usePostV1FundsConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
      options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FundsConfirmationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
        options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
            options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['funds-confirmations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SigningBasketsKey() {
  return ['v1', '/v1/signing-baskets', 'POST'] as const
}

export function usePostV1SigningBaskets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
      options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SigningBasketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
        options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
            options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['signing-baskets'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SigningBasketsBasketIdKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
) {
  return ['v1', '/v1/signing-baskets/{basketId}', params] as const
}

export function useGetV1SigningBasketsBasketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['signing-baskets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SigningBasketsBasketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['signing-baskets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1SigningBasketsBasketIdKey() {
  return ['v1', '/v1/signing-baskets/{basketId}', 'DELETE'] as const
}

export function useDeleteV1SigningBasketsBasketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SigningBasketsBasketIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['signing-baskets'](params).delete(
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

export function getGetV1SigningBasketsBasketIdAuthorisationsKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
) {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations', params] as const
}

export function useGetV1SigningBasketsBasketIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdAuthorisationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['signing-baskets'](params).authorisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SigningBasketsBasketIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdAuthorisationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['signing-baskets'](params).authorisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SigningBasketsBasketIdAuthorisationsKey() {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations', 'POST'] as const
}

export function usePostV1SigningBasketsBasketIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SigningBasketsBasketIdAuthorisationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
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
              ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['signing-baskets'](params).authorisations.post(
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

export function getGetV1SigningBasketsBasketIdAuthorisationsAuthorisationIdKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
) {
  return [
    'v1',
    '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}',
    params,
    params2,
  ] as const
}

export function useGetV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdAuthorisationsAuthorisationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['signing-baskets'](params)
          .authorisations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdAuthorisationsAuthorisationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['signing-baskets'](params)
          .authorisations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdKey() {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}', 'PUT'] as const
}

export function usePutV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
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
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['signing-baskets'](params)
          .authorisations(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SigningBasketsBasketIdStatusKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
) {
  return ['v1', '/v1/signing-baskets/{basketId}/status', params] as const
}

export function useGetV1SigningBasketsBasketIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['signing-baskets'](params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SigningBasketsBasketIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SigningBasketsBasketIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['signing-baskets'](params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentServicePaymentProductKey() {
  return ['v1', '/v1/{payment-service}/{payment-product}', 'POST'] as const
}

export function usePostV1PaymentServicePaymentProduct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentServicePaymentProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentServicePaymentProductPaymentIdKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1PaymentServicePaymentProductPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentServicePaymentProductPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PaymentServicePaymentProductPaymentIdKey() {
  return ['v1', '/v1/{payment-service}/{payment-product}/{paymentId}', 'DELETE'] as const
}

export function useDeleteV1PaymentServicePaymentProductPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PaymentServicePaymentProductPaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentServicePaymentProductPaymentIdAuthorisationsKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdAuthorisationsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          .authorisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdAuthorisationsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          .authorisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    'POST',
  ] as const
}

export function usePostV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          .authorisations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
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
          .v1(params)(params2)(params3)
          .authorisations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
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
          .v1(params)(params2)(params3)
          .authorisations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    'PUT',
  ] as const
}

export function usePutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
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
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          .authorisations(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsKey(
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
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          ['cancellation-authorisations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsKey(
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
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          ['cancellation-authorisations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    'POST',
  ] as const
}

export function usePostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>>
          >['cancellation-authorisations']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>>
          >['cancellation-authorisations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>>
          >['cancellation-authorisations']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>>
          >['cancellation-authorisations']['post']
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
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          ['cancellation-authorisations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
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
          .v1(params)(params2)(params3)
          ['cancellation-authorisations'](params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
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
          .v1(params)(params2)(params3)
          ['cancellation-authorisations'](params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
    'PUT',
  ] as const
}

export function usePutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['put']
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
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)(params2)(params3)
          ['cancellation-authorisations'](params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentServicePaymentProductPaymentIdStatusKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/status',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1PaymentServicePaymentProductPaymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdStatusKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params)(params2)(params3).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentServicePaymentProductPaymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentServicePaymentProductPaymentIdStatusKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params)(params2)(params3).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
