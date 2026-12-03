import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2AccountsKey(options?: Parameters<typeof client.v2.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/accounts', keyArgs] as const
}

export function useGetV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AccountsKey() {
  return ['v2', '/v2/accounts', 'POST'] as const
}

export function usePostV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.accounts.post>[0]
      options?: Parameters<typeof client.v2.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.accounts.post>[0]
        options?: Parameters<typeof client.v2.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.accounts.post>[0]
            options?: Parameters<typeof client.v2.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AccountsAccountIdKey(params: Parameters<typeof client.v2.accounts>[0]) {
  return ['v2', '/v2/accounts/{accountId}', params] as const
}

export function useGetV2AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AccountsAccountIdPolicyKey(
  params: Parameters<typeof client.v2.accounts>[0],
) {
  return ['v2', '/v2/accounts/{accountId}/policy', params] as const
}

export function useGetV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2AccountsAccountIdPolicyKey() {
  return ['v2', '/v2/accounts/{accountId}/policy', 'PUT'] as const
}

export function usePutV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2AccountsAccountIdPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.accounts(params).policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2AccountsAccountIdPolicyKey() {
  return ['v2', '/v2/accounts/{accountId}/policy', 'DELETE'] as const
}

export function useDeleteV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AccountsAccountIdPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .accounts(params)
          .policy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AccountsAccountIdBalancesKey(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/accounts/{accountId}/balances', params, keyArgs] as const
}

export function useGetV2AccountsAccountIdBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts(params).balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AccountsAccountIdBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.accounts(params).balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AccountsAccountIdBalancesAssetKey(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
) {
  return ['v2', '/v2/accounts/{accountId}/balances/{asset}', params, params2] as const
}

export function useGetV2AccountsAccountIdBalancesAsset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdBalancesAssetKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .accounts(params)
          .balances(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AccountsAccountIdBalancesAsset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AccountsAccountIdBalancesAssetKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .accounts(params)
          .balances(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function useGetV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomersKey() {
  return ['v2', '/v2/customers', 'POST'] as const
}

export function usePostV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.customers.post>[0]
      options?: Parameters<typeof client.v2.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.customers.post>[0]
        options?: Parameters<typeof client.v2.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.customers.post>[0]
            options?: Parameters<typeof client.v2.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersRequirementsKey(
  options: Parameters<typeof client.v2.customers.requirements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/requirements', keyArgs] as const
}

export function useGetV2CustomersRequirements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.requirements.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.customers.requirements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersRequirementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.requirements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersRequirements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.requirements.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.customers.requirements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersRequirementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.requirements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdKey(params: Parameters<typeof client.v2.customers>[0]) {
  return ['v2', '/v2/customers/{customerId}', params] as const
}

export function useGetV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CustomersCustomerIdKey() {
  return ['v2', '/v2/customers/{customerId}', 'PUT'] as const
}

export function usePutV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomersCustomerIdKey() {
  return ['v2', '/v2/customers/{customerId}', 'DELETE'] as const
}

export function useDeleteV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DepositDestinationsKey(
  options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deposit-destinations', keyArgs] as const
}

export function useGetV2DepositDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DepositDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['deposit-destinations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DepositDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DepositDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['deposit-destinations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DepositDestinationsKey() {
  return ['v2', '/v2/deposit-destinations', 'POST'] as const
}

export function usePostV2DepositDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
      options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DepositDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
        options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
            options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['deposit-destinations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DepositDestinationsDepositDestinationIdKey(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
) {
  return ['v2', '/v2/deposit-destinations/{depositDestinationId}', params] as const
}

export function useGetV2DepositDestinationsDepositDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DepositDestinationsDepositDestinationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['deposit-destinations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DepositDestinationsDepositDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DepositDestinationsDepositDestinationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['deposit-destinations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2TransfersKey(options?: Parameters<typeof client.v2.transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/transfers', keyArgs] as const
}

export function useGetV2Transfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Transfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TransfersKey() {
  return ['v2', '/v2/transfers', 'POST'] as const
}

export function usePostV2Transfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.transfers.post>[0]
      options?: Parameters<typeof client.v2.transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.transfers.post>[0]
        options?: Parameters<typeof client.v2.transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.transfers.post>[0]
            options?: Parameters<typeof client.v2.transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TransfersTransferIdKey(params: Parameters<typeof client.v2.transfers>[0]) {
  return ['v2', '/v2/transfers/{transferId}', params] as const
}

export function useGetV2TransfersTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TransfersTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TransfersTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TransfersTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TransfersTransferIdExecuteKey() {
  return ['v2', '/v2/transfers/{transferId}/execute', 'POST'] as const
}

export function usePostV2TransfersTransferIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TransfersTransferIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .transfers(params)
          .execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2TransfersTransferIdTravelRuleKey() {
  return ['v2', '/v2/transfers/{transferId}/travel-rule', 'POST'] as const
}

export function usePostV2TransfersTransferIdTravelRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TransfersTransferIdTravelRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .transfers(params)
          ['travel-rule'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentSessionsKey(
  options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions', keyArgs] as const
}

export function useGetV2PaymentSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentSessionsKey() {
  return ['v2', '/v2/payment-sessions', 'POST'] as const
}

export function usePostV2PaymentSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
      options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
        options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
            options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentSessionsPaymentSessionIdKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
) {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}', params] as const
}

export function useGetV2PaymentSessionsPaymentSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdCancelKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/cancel', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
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
              ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](params).cancel.post(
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

export function getGetV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet/options',
    params,
    keyArgs,
  ] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['payment-sessions']
            >['authorizations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.v2)['payment-sessions']
      >['authorizations']['wallet']['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsKey(
            params,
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
              (typeof client.v2)['payment-sessions']
            >['authorizations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).authorizations.wallet.options.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['payment-sessions']
            >['authorizations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.v2)['payment-sessions']
      >['authorizations']['wallet']['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsKey(
            params,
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
              (typeof client.v2)['payment-sessions']
            >['authorizations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).authorizations.wallet.options.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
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
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](
          params,
        ).authorizations.wallet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402Key() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/x402', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsX402<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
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
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](
          params,
        ).authorizations.x402.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/coinbase', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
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
                (typeof client.v2)['payment-sessions']
              >['authorizations']['coinbase']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['coinbase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](
          params,
        ).authorizations.coinbase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/mandate', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsMandate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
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
                (typeof client.v2)['payment-sessions']
              >['authorizations']['mandate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['mandate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](
          params,
        ).authorizations.mandate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentSessionsPaymentSessionIdAuthorizationsKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations', params, keyArgs] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdAuthorizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdAuthorizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).authorizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdAuthorizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdAuthorizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).authorizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations/{authorizationId}',
    params,
    params2,
  ] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .authorizations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .authorizations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PaymentSessionsPaymentSessionIdCapturesKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/captures', params, keyArgs] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdCaptures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdCapturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).captures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdCaptures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdCapturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).captures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdCapturesKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/captures', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdCaptures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdCapturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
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
              ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](params).captures.post(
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

export function getGetV2PaymentSessionsPaymentSessionIdCapturesCaptureIdKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/captures/{captureId}',
    params,
    params2,
  ] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdCapturesCaptureId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdCapturesCaptureIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .captures(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdCapturesCaptureId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdCapturesCaptureIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .captures(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PaymentSessionsPaymentSessionIdVoidsKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids', params, keyArgs] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdVoids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdVoidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params).voids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdVoids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdVoidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params).voids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdVoidsKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdVoids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdVoidsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](params).voids.post(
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

export function getGetV2PaymentSessionsPaymentSessionIdVoidsVoidIdKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
) {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids/{voidId}', params, params2] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdVoidsVoidId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdVoidsVoidIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .voids(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdVoidsVoidId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdVoidsVoidIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .voids(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PaymentSessionsPaymentSessionIdRefundsKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/refunds', params, keyArgs] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdRefundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdRefundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['payment-sessions'](params).refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentSessionsPaymentSessionIdRefundsKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/refunds', 'POST'] as const
}

export function usePostV2PaymentSessionsPaymentSessionIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentSessionsPaymentSessionIdRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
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
              ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['payment-sessions'](params).refunds.post(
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

export function getGetV2PaymentSessionsPaymentSessionIdRefundsRefundIdKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/refunds/{refundId}',
    params,
    params2,
  ] as const
}

export function useGetV2PaymentSessionsPaymentSessionIdRefundsRefundId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdRefundsRefundIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .refunds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentSessionsPaymentSessionIdRefundsRefundId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentSessionsPaymentSessionIdRefundsRefundIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-sessions'](params)
          .refunds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2MandatesKey(options?: Parameters<typeof client.v2.mandates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates', keyArgs] as const
}

export function useGetV2Mandates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.mandates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Mandates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.mandates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2MandatesKey() {
  return ['v2', '/v2/mandates', 'POST'] as const
}

export function usePostV2Mandates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.mandates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.mandates.post>[0]
      options?: Parameters<typeof client.v2.mandates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2MandatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.mandates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.mandates.post>[0]
        options?: Parameters<typeof client.v2.mandates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.mandates.post>[0]
            options?: Parameters<typeof client.v2.mandates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.mandates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdKey(params: Parameters<typeof client.v2.mandates>[0]) {
  return ['v2', '/v2/mandates/{mandateId}', params] as const
}

export function useGetV2MandatesMandateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2MandatesMandateIdCancelKey() {
  return ['v2', '/v2/mandates/{mandateId}/cancel', 'POST'] as const
}

export function usePostV2MandatesMandateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2MandatesMandateIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.mandates(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdRevocationsKey(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/revocations', params, keyArgs] as const
}

export function useGetV2MandatesMandateIdRevocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdRevocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates(params).revocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateIdRevocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdRevocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates(params).revocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdRevocationsRevocationIdKey(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
) {
  return ['v2', '/v2/mandates/{mandateId}/revocations/{revocationId}', params, params2] as const
}

export function useGetV2MandatesMandateIdRevocationsRevocationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdRevocationsRevocationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .revocations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateIdRevocationsRevocationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdRevocationsRevocationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .revocations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2MandatesMandateIdRevocationsWalletKey() {
  return ['v2', '/v2/mandates/{mandateId}/revocations/wallet', 'POST'] as const
}

export function usePostV2MandatesMandateIdRevocationsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2MandatesMandateIdRevocationsWalletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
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
              ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .mandates(params)
          .revocations.wallet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdRevocationsWalletOptionsKey(
  params: Parameters<typeof client.v2.mandates>[0],
) {
  return ['v2', '/v2/mandates/{mandateId}/revocations/wallet/options', params] as const
}

export function useGetV2MandatesMandateIdRevocationsWalletOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdRevocationsWalletOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .revocations.wallet.options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateIdRevocationsWalletOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdRevocationsWalletOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .revocations.wallet.options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdApprovalsKey(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/approvals', params, keyArgs] as const
}

export function useGetV2MandatesMandateIdApprovals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdApprovalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates(params).approvals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateIdApprovals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdApprovalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.mandates(params).approvals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdApprovalsApprovalIdKey(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
) {
  return ['v2', '/v2/mandates/{mandateId}/approvals/{approvalId}', params, params2] as const
}

export function useGetV2MandatesMandateIdApprovalsApprovalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdApprovalsApprovalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .approvals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateIdApprovalsApprovalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdApprovalsApprovalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .approvals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2MandatesMandateIdApprovalsWalletKey() {
  return ['v2', '/v2/mandates/{mandateId}/approvals/wallet', 'POST'] as const
}

export function usePostV2MandatesMandateIdApprovalsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2MandatesMandateIdApprovalsWalletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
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
              ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .mandates(params)
          .approvals.wallet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2MandatesMandateIdApprovalsWalletOptionsKey(
  params: Parameters<typeof client.v2.mandates>[0],
  options: Parameters<
    ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/approvals/wallet/options', params, keyArgs] as const
}

export function useGetV2MandatesMandateIdApprovalsWalletOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdApprovalsWalletOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .approvals.wallet.options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MandatesMandateIdApprovalsWalletOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MandatesMandateIdApprovalsWalletOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .mandates(params)
          .approvals.wallet.options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AcceptanceTopUpLinksKey() {
  return ['v2', '/v2/acceptance/top-up-links', 'POST'] as const
}

export function usePostV2AcceptanceTopUpLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
      options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AcceptanceTopUpLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
        options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
            options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.acceptance['top-up-links'].post(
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

export function getGetV2DisbursementsKey(
  options?: Parameters<typeof client.v2.disbursements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disbursements', keyArgs] as const
}

export function useGetV2Disbursements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.disbursements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisbursementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disbursements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Disbursements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.disbursements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisbursementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disbursements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DisbursementsKey() {
  return ['v2', '/v2/disbursements', 'POST'] as const
}

export function usePostV2Disbursements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disbursements.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.disbursements.post>[0]
      options?: Parameters<typeof client.v2.disbursements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DisbursementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.disbursements.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.disbursements.post>[0]
        options?: Parameters<typeof client.v2.disbursements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.disbursements.post>[0]
            options?: Parameters<typeof client.v2.disbursements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.disbursements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DisbursementsDisbursementIdKey(
  params: Parameters<typeof client.v2.disbursements>[0],
) {
  return ['v2', '/v2/disbursements/{disbursementId}', params] as const
}

export function useGetV2DisbursementsDisbursementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disbursements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisbursementsDisbursementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disbursements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DisbursementsDisbursementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disbursements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisbursementsDisbursementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disbursements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EndUsersKey(
  options?: Parameters<(typeof client.v2)['end-users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/end-users', keyArgs] as const
}

export function useGetV2EndUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['end-users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EndUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['end-users'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EndUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['end-users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EndUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['end-users'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EndUsersKey() {
  return ['v2', '/v2/end-users', 'POST'] as const
}

export function usePostV2EndUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['end-users']['post']>[0]
      options: Parameters<(typeof client.v2)['end-users']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EndUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['end-users']['post']>[0]
        options: Parameters<(typeof client.v2)['end-users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['end-users']['post']>[0]
            options: Parameters<(typeof client.v2)['end-users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['end-users'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EndUsersAuthValidateTokenKey() {
  return ['v2', '/v2/end-users/auth/validate-token', 'POST'] as const
}

export function usePostV2EndUsersAuthValidateToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
      options?: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EndUsersAuthValidateTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
        options?: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
            options?: Parameters<
              (typeof client.v2)['end-users']['auth']['validate-token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['end-users'].auth['validate-token'].post(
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

export function getGetV2EndUsersUserIdKey(params: Parameters<(typeof client.v2)['end-users']>[0]) {
  return ['v2', '/v2/end-users/{userId}', params] as const
}

export function useGetV2EndUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EndUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['end-users'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EndUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EndUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['end-users'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EndUsersLookupKey(
  options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/end-users/lookup', keyArgs] as const
}

export function useGetV2EndUsersLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EndUsersLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['end-users'].lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EndUsersLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EndUsersLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['end-users'].lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EndUsersUserIdEvmKey() {
  return ['v2', '/v2/end-users/{userId}/evm', 'POST'] as const
}

export function usePostV2EndUsersUserIdEvm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EndUsersUserIdEvmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['end-users'](params).evm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EndUsersUserIdEvmSmartAccountKey() {
  return ['v2', '/v2/end-users/{userId}/evm-smart-account', 'POST'] as const
}

export function usePostV2EndUsersUserIdEvmSmartAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EndUsersUserIdEvmSmartAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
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
              ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['end-users'](params)['evm-smart-account'].post(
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

export function getPostV2EndUsersUserIdSolanaKey() {
  return ['v2', '/v2/end-users/{userId}/solana', 'POST'] as const
}

export function usePostV2EndUsersUserIdSolana<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EndUsersUserIdSolanaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['end-users'](params).solana.post(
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

export function getPostV2EndUsersImportKey() {
  return ['v2', '/v2/end-users/import', 'POST'] as const
}

export function usePostV2EndUsersImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
      options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EndUsersImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
        options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
            options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['end-users'].import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEvmBorrowProductsKey(
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/embedded-wallet-api/evm/borrow-products', keyArgs] as const
}

export function useGetV2EmbeddedWalletApiEvmBorrowProducts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEvmBorrowProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['embedded-wallet-api'].evm['borrow-products'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEvmBorrowProducts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEvmBorrowProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['embedded-wallet-api'].evm['borrow-products'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/evm/borrow-products/{borrowProductId}',
    params,
    keyArgs,
  ] as const
}

export function useGetV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['embedded-wallet-api'].evm['borrow-products'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['embedded-wallet-api'].evm['borrow-products'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/transaction', 'POST'] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['transaction']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm.sign.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/send/transaction', 'POST'] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['send']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['send']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['send']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['send']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['send']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['send']['transaction']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['send']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['send']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm.send.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/send/{asset}',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>['send']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['send']
            >['post']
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['send']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['send']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['send']
            >['post']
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['send']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['send']
          >['post']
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
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['send']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['send']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm(params2)
          .send(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
    >['lend']['positions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/positions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
      >['lend']['positions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsKey(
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm(params2)
          .lend.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
      >['lend']['positions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsKey(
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm(params2)
          .lend.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/deposit',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['deposit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['deposit']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['deposit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['deposit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['deposit']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['deposit']['post']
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
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['deposit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm(params2)
          .lend.deposit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/withdraw',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['withdraw']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['withdraw']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['withdraw']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['withdraw']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['withdraw']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['withdraw']['post']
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
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['withdraw']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm(params2)
          .lend.withdraw.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/message', 'POST'] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['message']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['message']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['message']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['message']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['message']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['message']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['message']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['message']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm.sign.message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/typed-data', 'POST'] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['typed-data']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['typed-data']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['typed-data']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['typed-data']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['typed-data']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['typed-data']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['typed-data']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['typed-data']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm.sign['typed-data'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEndUsersUserIdDelegationKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation', params, keyArgs] as const
}

export function useGetV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdDelegationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .delegation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdDelegationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .delegation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation', 'DELETE'] as const
}

export function useDeleteV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .delegation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation/revoke', 'POST'] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['delegation']['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['delegation']['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['delegation']['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['delegation']['revoke']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .delegation.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
    >['delegation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
      >['delegation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey(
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .address(params2)
          .delegation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
      >['delegation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey(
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .address(params2)
          .delegation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['post']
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
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .address(params2)
          .delegation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    'DELETE',
  ] as const
}

export function useDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['delete']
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
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .address(params2)
          .delegation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation/revoke',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['revoke']['post']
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
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .address(params2)
          .delegation.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/eip7702/delegation',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['eip7702']['delegation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['eip7702']['delegation']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['eip7702']['delegation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['eip7702']['delegation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['eip7702']['delegation']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['eip7702']['delegation']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['eip7702']['delegation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['eip7702']['delegation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm.eip7702.delegation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/user-operations/{userOpHash}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['user-operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashKey(
            params,
            params2,
            params3,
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
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['user-operations'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['user-operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashKey(
            params,
            params2,
            params3,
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
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['user-operations'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/send',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['send']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['send']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['send']['post']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          .send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['borrow-positions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['borrow-positions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsKey(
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['borrow-positions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['borrow-positions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsKey(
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['borrow-positions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['post']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['borrow-positions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/adjust',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['adjust']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['adjust']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['adjust']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['adjust']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['adjust']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['adjust']['post']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['adjust']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['adjust']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['borrow-positions'].adjust.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/close',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['close']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['close']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['close']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['close']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['close']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['close']['post']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['close']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['close']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          ['borrow-positions'].close.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/deposit',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['deposit']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['deposit']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['deposit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['deposit']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['deposit']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['deposit']['post']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['deposit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          .lend.deposit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/withdraw',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['withdraw']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['withdraw']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['withdraw']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['withdraw']['post']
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
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['withdraw']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['withdraw']['post']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['withdraw']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .evm['smart-accounts'](params2)
          .lend.withdraw.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/message', 'POST'] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['message']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['message']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['message']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['message']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['message']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['message']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['message']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['message']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .solana.sign.message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/transaction',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['transaction']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .solana.sign.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/x402-payment',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['x402-payment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['x402-payment']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['x402-payment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['x402-payment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['x402-payment']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['x402-payment']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['x402-payment']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['x402-payment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .solana.sign['x402-payment'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/send/transaction',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['send']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['send']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['send']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['send']['transaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['send']['transaction']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['send']['transaction']['post']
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
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['send']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['send']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .solana.send.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/{address}/send/{asset}',
    'POST',
  ] as const
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']>['send']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
              >['send']
            >['post']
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
            >['send']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
            >['send']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
              >['send']
            >['post']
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
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
            >['send']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
            >['send']
          >['post']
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
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
                >['send']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
                >['send']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](params)
          .solana(params2)
          .send(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmAccountsKey(options?: Parameters<typeof client.v2.evm.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/accounts', keyArgs] as const
}

export function useGetV2EvmAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.evm.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.evm.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmAccountsKey() {
  return ['v2', '/v2/evm/accounts', 'POST'] as const
}

export function usePostV2EvmAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.evm.accounts.post>[0]
      options: Parameters<typeof client.v2.evm.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.evm.accounts.post>[0]
        options: Parameters<typeof client.v2.evm.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.evm.accounts.post>[0]
            options: Parameters<typeof client.v2.evm.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmAccountsAddressKey(
  params: Parameters<typeof client.v2.evm.accounts>[0],
) {
  return ['v2', '/v2/evm/accounts/{address}', params] as const
}

export function useGetV2EvmAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmAccountsAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmAccountsAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EvmAccountsAddressKey() {
  return ['v2', '/v2/evm/accounts/{address}', 'PUT'] as const
}

export function usePutV2EvmAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EvmAccountsAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm.accounts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmAccountsByNameNameKey(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
) {
  return ['v2', '/v2/evm/accounts/by-name/{name}', params] as const
}

export function useGetV2EvmAccountsByNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmAccountsByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.accounts['by-name'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmAccountsByNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmAccountsByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.accounts['by-name'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressSendTransactionKey() {
  return ['v2', '/v2/evm/accounts/{address}/send/transaction', 'POST'] as const
}

export function usePostV2EvmAccountsAddressSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressSendTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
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
              ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .send.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressSignTransactionKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/transaction', 'POST'] as const
}

export function usePostV2EvmAccountsAddressSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressSignTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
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
              ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .sign.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressSignKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign', 'POST'] as const
}

export function usePostV2EvmAccountsAddressSign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressSignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .sign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressSignMessageKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/message', 'POST'] as const
}

export function usePostV2EvmAccountsAddressSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressSignMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[1]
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
              ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .sign.message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressSignTypedDataKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/typed-data', 'POST'] as const
}

export function usePostV2EvmAccountsAddressSignTypedData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressSignTypedDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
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
              ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .sign['typed-data'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressEip7702DelegationKey() {
  return ['v2', '/v2/evm/accounts/{address}/eip7702/delegation', 'POST'] as const
}

export function usePostV2EvmAccountsAddressEip7702Delegation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressEip7702DelegationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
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
              ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .eip7702.delegation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmEip7702DelegationOperationsDelegationOperationIdKey(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
) {
  return ['v2', '/v2/evm/eip7702/delegation-operations/{delegationOperationId}', params] as const
}

export function useGetV2EvmEip7702DelegationOperationsDelegationOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmEip7702DelegationOperationsDelegationOperationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.evm.eip7702['delegation-operations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmEip7702DelegationOperationsDelegationOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmEip7702DelegationOperationsDelegationOperationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.evm.eip7702['delegation-operations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EvmSmartAccountsKey(
  options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/smart-accounts', keyArgs] as const
}

export function useGetV2EvmSmartAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmSmartAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsKey() {
  return ['v2', '/v2/evm/smart-accounts', 'POST'] as const
}

export function usePostV2EvmSmartAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
      options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
        options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
            options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmSmartAccountsByNameNameKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
) {
  return ['v2', '/v2/evm/smart-accounts/by-name/{name}', params] as const
}

export function useGetV2EvmSmartAccountsByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts']
          ['by-name'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmSmartAccountsByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts']
          ['by-name'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmAccountsImportKey() {
  return ['v2', '/v2/evm/accounts/import', 'POST'] as const
}

export function usePostV2EvmAccountsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
      options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
        options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
            options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm.accounts.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressExportKey() {
  return ['v2', '/v2/evm/accounts/{address}/export', 'POST'] as const
}

export function usePostV2EvmAccountsAddressExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsExportByNameNameKey() {
  return ['v2', '/v2/evm/accounts/export/by-name/{name}', 'POST'] as const
}

export function usePostV2EvmAccountsExportByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.accounts.export)['by-name']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsExportByNameNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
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
              ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm.accounts.export['by-name'](params).post(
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

export function getGetV2EvmSmartAccountsAddressKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
) {
  return ['v2', '/v2/evm/smart-accounts/{address}', params] as const
}

export function useGetV2EvmSmartAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmSmartAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EvmSmartAccountsAddressKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}', 'PUT'] as const
}

export function usePutV2EvmSmartAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EvmSmartAccountsAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params).put(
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

export function getPostV2EvmSmartAccountsAddressUserOperationsKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/user-operations', 'POST'] as const
}

export function usePostV2EvmSmartAccountsAddressUserOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressUserOperationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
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
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)[
          'user-operations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendKey() {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/prepare-and-send',
    'POST',
  ] as const
}

export function usePostV2EvmSmartAccountsAddressUserOperationsPrepareAndSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['user-operations']['prepare-and-send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['user-operations']['prepare-and-send']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['user-operations']['prepare-and-send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['user-operations']['prepare-and-send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['user-operations']['prepare-and-send']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['user-operations']['prepare-and-send']['post']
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
                (typeof client.v2.evm)['smart-accounts']
              >['user-operations']['prepare-and-send']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['user-operations']['prepare-and-send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)['user-operations'][
          'prepare-and-send'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmSmartAccountsAddressUserOperationsUserOpHashKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
) {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}',
    params,
    params2,
  ] as const
}

export function useGetV2EvmSmartAccountsAddressUserOperationsUserOpHash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsAddressUserOperationsUserOpHashKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)
          ['user-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmSmartAccountsAddressUserOperationsUserOpHash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsAddressUserOperationsUserOpHashKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)
          ['user-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendKey() {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}/send',
    'POST',
  ] as const
}

export function usePostV2EvmSmartAccountsAddressUserOperationsUserOpHashSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
          >['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
          >['send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
          >['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
          >['send']['post']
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
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)
          ['user-operations'](params2)
          .send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions', 'POST'] as const
}

export function usePostV2EvmSmartAccountsAddressSpendPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressSpendPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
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
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)[
          'spend-permissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmSmartAccountsAddressSpendPermissionsListKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions/list', params, keyArgs] as const
}

export function useGetV2EvmSmartAccountsAddressSpendPermissionsList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsAddressSpendPermissionsListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.evm['smart-accounts'](params)['spend-permissions'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmSmartAccountsAddressSpendPermissionsList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSmartAccountsAddressSpendPermissionsListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.evm['smart-accounts'](params)['spend-permissions'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions/revoke', 'POST'] as const
}

export function usePostV2EvmSmartAccountsAddressSpendPermissionsRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['spend-permissions']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['spend-permissions']['revoke']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['spend-permissions']['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['spend-permissions']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['spend-permissions']['revoke']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['spend-permissions']['revoke']['post']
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
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['revoke']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params)[
          'spend-permissions'
        ].revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LendVaultsKey(options?: Parameters<typeof client.v2.lend.vaults.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/lend/vaults', keyArgs] as const
}

export function useGetV2LendVaults<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.lend.vaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LendVaultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.lend.vaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LendVaults<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.lend.vaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LendVaultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.lend.vaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LendVaultsVaultIdKey(params: Parameters<typeof client.v2.lend.vaults>[0]) {
  return ['v2', '/v2/lend/vaults/{vaultId}', params] as const
}

export function useGetV2LendVaultsVaultId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.lend.vaults>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LendVaultsVaultIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.lend.vaults(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LendVaultsVaultId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.lend.vaults>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LendVaultsVaultIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.lend.vaults(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LendPositionsKey(
  options: Parameters<typeof client.v2.lend.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/lend/positions', keyArgs] as const
}

export function useGetV2LendPositions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.positions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.lend.positions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LendPositionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.lend.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LendPositions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.positions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.lend.positions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LendPositionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.lend.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressLendRedeemFeesKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/redeem-fees', 'POST'] as const
}

export function usePostV2EvmAccountsAddressLendRedeemFees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressLendRedeemFeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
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
              ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .lend['redeem-fees'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressLendRedeemFeesKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/redeem-fees', 'POST'] as const
}

export function usePostV2EvmSmartAccountsAddressLendRedeemFees<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressLendRedeemFeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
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
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params).lend[
          'redeem-fees'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmAccountsAddressLendDepositKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/deposit', 'POST'] as const
}

export function usePostV2EvmAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressLendDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[1]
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
              ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .lend.deposit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressLendDepositKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/deposit', 'POST'] as const
}

export function usePostV2EvmSmartAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressLendDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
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
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params).lend.deposit.post(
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

export function getPostV2EvmAccountsAddressLendWithdrawKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/withdraw', 'POST'] as const
}

export function usePostV2EvmAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmAccountsAddressLendWithdrawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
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
              ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm
          .accounts(params)
          .lend.withdraw.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EvmSmartAccountsAddressLendWithdrawKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/withdraw', 'POST'] as const
}

export function usePostV2EvmSmartAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSmartAccountsAddressLendWithdrawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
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
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm['smart-accounts'](params).lend.withdraw.post(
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

export function getGetV2EvmSwapsQuoteKey(
  options: Parameters<typeof client.v2.evm.swaps.quote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/swaps/quote', keyArgs] as const
}

export function useGetV2EvmSwapsQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.evm.swaps.quote.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSwapsQuoteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.swaps.quote.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmSwapsQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.evm.swaps.quote.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmSwapsQuoteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.evm.swaps.quote.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmSwapsKey() {
  return ['v2', '/v2/evm/swaps', 'POST'] as const
}

export function usePostV2EvmSwaps<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.evm.swaps.post>[0]
      options?: Parameters<typeof client.v2.evm.swaps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmSwapsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.evm.swaps.post>[0]
        options?: Parameters<typeof client.v2.evm.swaps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.evm.swaps.post>[0]
            options?: Parameters<typeof client.v2.evm.swaps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm.swaps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EvmTokenBalancesNetworkAddressKey(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/token-balances/{network}/{address}', params, params2, keyArgs] as const
}

export function useGetV2EvmTokenBalancesNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmTokenBalancesNetworkAddressKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.evm['token-balances'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EvmTokenBalancesNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EvmTokenBalancesNetworkAddressKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.evm['token-balances'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EvmFaucetKey() {
  return ['v2', '/v2/evm/faucet', 'POST'] as const
}

export function usePostV2EvmFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.evm.faucet.post>[0]
      options?: Parameters<typeof client.v2.evm.faucet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EvmFaucetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.evm.faucet.post>[0]
        options?: Parameters<typeof client.v2.evm.faucet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.evm.faucet.post>[0]
            options?: Parameters<typeof client.v2.evm.faucet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.evm.faucet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PolicyEnginePoliciesKey(
  options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/policy-engine/policies', keyArgs] as const
}

export function useGetV2PolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PolicyEnginePoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['policy-engine'].policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PolicyEnginePoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['policy-engine'].policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PolicyEnginePoliciesKey() {
  return ['v2', '/v2/policy-engine/policies', 'POST'] as const
}

export function usePostV2PolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
      options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PolicyEnginePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
        options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
            options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['policy-engine'].policies.post(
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

export function getPostV2PolicyEngineSimulateKey() {
  return ['v2', '/v2/policy-engine/simulate', 'POST'] as const
}

export function usePostV2PolicyEngineSimulate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
      options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PolicyEngineSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
        options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
            options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['policy-engine'].simulate.post(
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

export function getGetV2PolicyEnginePoliciesPolicyIdKey(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/policy-engine/policies/{policyId}', params, keyArgs] as const
}

export function useGetV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PolicyEnginePoliciesPolicyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['policy-engine'].policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PolicyEnginePoliciesPolicyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['policy-engine'].policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2PolicyEnginePoliciesPolicyIdKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}', 'PUT'] as const
}

export function usePutV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2PolicyEnginePoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['policy-engine']
          .policies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2PolicyEnginePoliciesPolicyIdKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}', 'DELETE'] as const
}

export function useDeleteV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2PolicyEnginePoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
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
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['policy-engine']
          .policies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PolicyEnginePoliciesPolicyIdPauseKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}/pause', 'POST'] as const
}

export function usePostV2PolicyEnginePoliciesPolicyIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PolicyEnginePoliciesPolicyIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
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
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['policy-engine']
          .policies(params)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PolicyEnginePoliciesPolicyIdResumeKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}/resume', 'POST'] as const
}

export function usePostV2PolicyEnginePoliciesPolicyIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PolicyEnginePoliciesPolicyIdResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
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
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['policy-engine']
          .policies(params)
          .resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SolanaAccountsKey(
  options?: Parameters<typeof client.v2.solana.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/solana/accounts', keyArgs] as const
}

export function useGetV2SolanaAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.solana.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.solana.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SolanaAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.solana.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.solana.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SolanaAccountsKey() {
  return ['v2', '/v2/solana/accounts', 'POST'] as const
}

export function usePostV2SolanaAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.solana.accounts.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.solana.accounts.post>[0]
        options: Parameters<typeof client.v2.solana.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.solana.accounts.post>[0]
            options: Parameters<typeof client.v2.solana.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SolanaAccountsAddressKey(
  params: Parameters<typeof client.v2.solana.accounts>[0],
) {
  return ['v2', '/v2/solana/accounts/{address}', params] as const
}

export function useGetV2SolanaAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaAccountsAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.solana.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SolanaAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaAccountsAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.solana.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2SolanaAccountsAddressKey() {
  return ['v2', '/v2/solana/accounts/{address}', 'PUT'] as const
}

export function usePutV2SolanaAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2SolanaAccountsAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana.accounts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SolanaAccountsByNameNameKey(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
) {
  return ['v2', '/v2/solana/accounts/by-name/{name}', params] as const
}

export function useGetV2SolanaAccountsByNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaAccountsByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.solana.accounts['by-name'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SolanaAccountsByNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaAccountsByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.solana.accounts['by-name'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SolanaAccountsImportKey() {
  return ['v2', '/v2/solana/accounts/import', 'POST'] as const
}

export function usePostV2SolanaAccountsImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
        options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
            options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana.accounts.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SolanaAccountsAddressExportKey() {
  return ['v2', '/v2/solana/accounts/{address}/export', 'POST'] as const
}

export function usePostV2SolanaAccountsAddressExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsAddressExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana
          .accounts(params)
          .export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SolanaAccountsExportByNameNameKey() {
  return ['v2', '/v2/solana/accounts/export/by-name/{name}', 'POST'] as const
}

export function usePostV2SolanaAccountsExportByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana.accounts.export)['by-name']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsExportByNameNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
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
              ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana.accounts.export['by-name'](params).post(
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

export function getPostV2SolanaAccountsAddressSignTransactionKey() {
  return ['v2', '/v2/solana/accounts/{address}/sign/transaction', 'POST'] as const
}

export function usePostV2SolanaAccountsAddressSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsAddressSignTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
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
              ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana
          .accounts(params)
          .sign.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SolanaAccountsAddressSignMessageKey() {
  return ['v2', '/v2/solana/accounts/{address}/sign/message', 'POST'] as const
}

export function usePostV2SolanaAccountsAddressSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsAddressSignMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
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
              ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana
          .accounts(params)
          .sign.message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SolanaAccountsSendTransactionKey() {
  return ['v2', '/v2/solana/accounts/send/transaction', 'POST'] as const
}

export function usePostV2SolanaAccountsSendTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaAccountsSendTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
        options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
            options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana.accounts.send.transaction.post(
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

export function getPostV2SolanaFaucetKey() {
  return ['v2', '/v2/solana/faucet', 'POST'] as const
}

export function usePostV2SolanaFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.solana.faucet.post>[0]
      options?: Parameters<typeof client.v2.solana.faucet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SolanaFaucetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.solana.faucet.post>[0]
        options?: Parameters<typeof client.v2.solana.faucet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.solana.faucet.post>[0]
            options?: Parameters<typeof client.v2.solana.faucet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.solana.faucet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SolanaTokenBalancesNetworkAddressKey(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/solana/token-balances/{network}/{address}', params, params2, keyArgs] as const
}

export function useGetV2SolanaTokenBalancesNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaTokenBalancesNetworkAddressKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.solana['token-balances'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SolanaTokenBalancesNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SolanaTokenBalancesNetworkAddressKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.solana['token-balances'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DataQueryRunKey() {
  return ['v2', '/v2/data/query/run', 'POST'] as const
}

export function usePostV2DataQueryRun<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.run.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.run.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.data.query.run.post>[0]
      options?: Parameters<typeof client.v2.data.query.run.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DataQueryRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.data.query.run.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.data.query.run.post>[0]
        options?: Parameters<typeof client.v2.data.query.run.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.data.query.run.post>[0]
            options?: Parameters<typeof client.v2.data.query.run.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.data.query.run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DataQueryGrammarKey() {
  return ['v2', '/v2/data/query/grammar'] as const
}

export function useGetV2DataQueryGrammar<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.data.query.grammar.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2DataQueryGrammarKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.query.grammar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataQueryGrammar<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.data.query.grammar.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2DataQueryGrammarKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.query.grammar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataQuerySchemaKey(
  options?: Parameters<typeof client.v2.data.query.schema.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/query/schema', keyArgs] as const
}

export function useGetV2DataQuerySchema<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.data.query.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataQuerySchemaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.query.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataQuerySchema<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.data.query.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataQuerySchemaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.query.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataEvmTokenOwnershipNetworkAddressKey(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
) {
  return ['v2', '/v2/data/evm/token-ownership/{network}/{address}', params, params2] as const
}

export function useGetV2DataEvmTokenOwnershipNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataEvmTokenOwnershipNetworkAddressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.data.evm['token-ownership'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataEvmTokenOwnershipNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataEvmTokenOwnershipNetworkAddressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.data.evm['token-ownership'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataEvmTokenBalancesNetworkAddressKey(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/evm/token-balances/{network}/{address}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2DataEvmTokenBalancesNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataEvmTokenBalancesNetworkAddressKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.data.evm['token-balances'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataEvmTokenBalancesNetworkAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataEvmTokenBalancesNetworkAddressKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.data.evm['token-balances'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataWebhooksSubscriptionsKey(
  options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/webhooks/subscriptions', keyArgs] as const
}

export function useGetV2DataWebhooksSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DataWebhooksSubscriptionsKey() {
  return ['v2', '/v2/data/webhooks/subscriptions', 'POST'] as const
}

export function usePostV2DataWebhooksSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
      options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DataWebhooksSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
        options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
            options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.data.webhooks.subscriptions.post(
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

export function getGetV2DataWebhooksSubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
) {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', params] as const
}

export function useGetV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2DataWebhooksSubscriptionsSubscriptionIdKey() {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function usePutV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2DataWebhooksSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2DataWebhooksSubscriptionsSubscriptionIdKey() {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function useDeleteV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DataWebhooksSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DataWebhooksSubscriptionsSubscriptionIdEventsKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}/events', params, keyArgs] as const
}

export function useGetV2DataWebhooksSubscriptionsSubscriptionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptionsSubscriptionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/matches',
    params,
    keyArgs,
  ] as const
}

export function useGetV2DataWebhooksSubscriptionsSubscriptionIdMatches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .matches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptionsSubscriptionIdMatches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .matches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
) {
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/matches/{matchId}',
    params,
    params2,
  ] as const
}

export function useGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .matches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .matches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries',
    params,
    keyArgs,
  ] as const
}

export function useGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .deliveries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .deliveries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
) {
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries/{deliveryId}',
    params,
    params2,
  ] as const
}

export function useGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .deliveries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(params)
          .deliveries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2X402VerifyKey() {
  return ['v2', '/v2/x402/verify', 'POST'] as const
}

export function usePostV2X402Verify<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.x402.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.x402.verify.post>[0]
      options?: Parameters<typeof client.v2.x402.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2X402VerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.x402.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.x402.verify.post>[0]
        options?: Parameters<typeof client.v2.x402.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.x402.verify.post>[0]
            options?: Parameters<typeof client.v2.x402.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.x402.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2X402SettleKey() {
  return ['v2', '/v2/x402/settle', 'POST'] as const
}

export function usePostV2X402Settle<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.settle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.x402.settle.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.x402.settle.post>[0]
      options?: Parameters<typeof client.v2.x402.settle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2X402SettleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.x402.settle.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.x402.settle.post>[0]
        options?: Parameters<typeof client.v2.x402.settle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.x402.settle.post>[0]
            options?: Parameters<typeof client.v2.x402.settle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.x402.settle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2X402SupportedKey() {
  return ['v2', '/v2/x402/supported'] as const
}

export function useGetV2X402Supported<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.supported.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.supported.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2X402SupportedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.supported.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2X402Supported<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.supported.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.supported.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2X402SupportedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.supported.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2X402DiscoveryResourcesKey(
  options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/resources', keyArgs] as const
}

export function useGetV2X402DiscoveryResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2X402DiscoveryResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2X402DiscoveryMerchantKey(
  options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/merchant', keyArgs] as const
}

export function useGetV2X402DiscoveryMerchant<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryMerchantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.merchant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2X402DiscoveryMerchant<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryMerchantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.merchant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2X402DiscoverySearchKey(
  options?: Parameters<typeof client.v2.x402.discovery.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/search', keyArgs] as const
}

export function useGetV2X402DiscoverySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.discovery.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoverySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2X402DiscoverySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.discovery.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoverySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2X402DiscoveryMcpKey() {
  return ['v2', '/v2/x402/discovery/mcp', 'POST'] as const
}

export function usePostV2X402DiscoveryMcp<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
      options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2X402DiscoveryMcpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
        options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
            options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.x402.discovery.mcp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2X402DiscoveryBundlesKey() {
  return ['v2', '/v2/x402/discovery/bundles'] as const
}

export function useGetV2X402DiscoveryBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryBundlesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2X402DiscoveryBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryBundlesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2X402DiscoveryBundlesBundleSlugKey(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
) {
  return ['v2', '/v2/x402/discovery/bundles/{bundleSlug}', params] as const
}

export function useGetV2X402DiscoveryBundlesBundleSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryBundlesBundleSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.bundles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2X402DiscoveryBundlesBundleSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2X402DiscoveryBundlesBundleSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.x402.discovery.bundles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2X402ValidateKey() {
  return ['v2', '/v2/x402/validate', 'POST'] as const
}

export function usePostV2X402Validate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.validate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.x402.validate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.x402.validate.post>[0]
      options?: Parameters<typeof client.v2.x402.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2X402ValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.x402.validate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.x402.validate.post>[0]
        options?: Parameters<typeof client.v2.x402.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.x402.validate.post>[0]
            options?: Parameters<typeof client.v2.x402.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.x402.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OnrampVerificationsKey() {
  return ['v2', '/v2/onramp/verifications', 'POST'] as const
}

export function usePostV2OnrampVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.verifications.post>[0]
      options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampVerificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.verifications.post>[0]
        options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.verifications.post>[0]
            options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.verifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OnrampVerificationsVerificationIdSubmitKey() {
  return ['v2', '/v2/onramp/verifications/{verificationId}/submit', 'POST'] as const
}

export function usePostV2OnrampVerificationsVerificationIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.onramp.verifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampVerificationsVerificationIdSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.onramp.verifications>['submit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp
          .verifications(params)
          .submit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OnrampOrdersKey() {
  return ['v2', '/v2/onramp/orders', 'POST'] as const
}

export function usePostV2OnrampOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.orders.post>[0]
      options?: Parameters<typeof client.v2.onramp.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.orders.post>[0]
        options?: Parameters<typeof client.v2.onramp.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.orders.post>[0]
            options?: Parameters<typeof client.v2.onramp.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2OnrampOrdersOrderIdKey(
  params: Parameters<typeof client.v2.onramp.orders>[0],
) {
  return ['v2', '/v2/onramp/orders/{orderId}', params] as const
}

export function useGetV2OnrampOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.onramp.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OnrampOrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.onramp.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OnrampOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.onramp.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OnrampOrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.onramp.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2OnrampSessionsKey() {
  return ['v2', '/v2/onramp/sessions', 'POST'] as const
}

export function usePostV2OnrampSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.sessions.post>[0]
      options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.sessions.post>[0]
        options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.sessions.post>[0]
            options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OnrampMobileSessionsChallengesKey() {
  return ['v2', '/v2/onramp/mobile/sessions/challenges', 'POST'] as const
}

export function usePostV2OnrampMobileSessionsChallenges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampMobileSessionsChallengesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
        options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.mobile.sessions.challenges.post(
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

export function getPostV2OnrampMobileSessionsKey() {
  return ['v2', '/v2/onramp/mobile/sessions', 'POST'] as const
}

export function usePostV2OnrampMobileSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampMobileSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
        options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.mobile.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OnrampMobileAttestationChallengesKey() {
  return ['v2', '/v2/onramp/mobile/attestation/challenges', 'POST'] as const
}

export function usePostV2OnrampMobileAttestationChallenges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampMobileAttestationChallengesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
        options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.mobile.attestation.challenges.post(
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

export function getPostV2OnrampMobileAttestationRegistrationsKey() {
  return ['v2', '/v2/onramp/mobile/attestation/registrations', 'POST'] as const
}

export function usePostV2OnrampMobileAttestationRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampMobileAttestationRegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
        options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.mobile.attestation.registrations.post(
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

export function getPostV2OnrampLimitsKey() {
  return ['v2', '/v2/onramp/limits', 'POST'] as const
}

export function usePostV2OnrampLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.limits.post>[0]
      options?: Parameters<typeof client.v2.onramp.limits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.limits.post>[0]
        options?: Parameters<typeof client.v2.onramp.limits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.limits.post>[0]
            options?: Parameters<typeof client.v2.onramp.limits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.limits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OnrampLimitsUpgradeKey() {
  return ['v2', '/v2/onramp/limits/upgrade', 'POST'] as const
}

export function usePostV2OnrampLimitsUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
      options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OnrampLimitsUpgradeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
        options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
            options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.onramp.limits.upgrade.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentMethodsKey(
  options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-methods', keyArgs] as const
}

export function useGetV2PaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentMethodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-methods'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentMethodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-methods'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PaymentMethodsPaymentMethodIdKey(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
) {
  return ['v2', '/v2/payment-methods/{paymentMethodId}', params] as const
}

export function useGetV2PaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentMethodsPaymentMethodIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-methods'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentMethodsPaymentMethodIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['payment-methods'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
