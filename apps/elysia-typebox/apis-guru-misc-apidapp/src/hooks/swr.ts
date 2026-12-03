import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getBlockKey() {
  return ['block'] as const
}

export function getBlockchainKey() {
  return ['blockchain'] as const
}

export function getContractKey() {
  return ['contract'] as const
}

export function getEchoKey() {
  return ['echo'] as const
}

export function getErc20Key() {
  return ['erc20'] as const
}

export function getKeyKey() {
  return ['key'] as const
}

export function getTransactionKey() {
  return ['transaction'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getWalletKey() {
  return ['wallet'] as const
}

export function getOptionsIndexKey() {
  return ['', '/', 'OPTIONS'] as const
}

export function useOptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.options>[0] }
    >(
      swrKey,
      async (_key: Key, { arg }: { arg: { options?: Parameters<typeof client.options>[0] } }) => {
        const { data, error } = await client.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountKey() {
  return ['account', '/account', 'POST'] as const
}

export function usePostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.post>[0]
        options?: Parameters<typeof client.account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.post>[0]
            options?: Parameters<typeof client.account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAccountKey() {
  return ['account', '/account', 'OPTIONS'] as const
}

export function useOptionsAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.account.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.account.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.account.options>[0] } },
      ) => {
        const { data, error } = await client.account.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdKey(params: Parameters<typeof client.account>[0]) {
  return ['account', '/account/{id}', params] as const
}

export function useGetAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAccountIdKey() {
  return ['account', '/account/{id}', 'OPTIONS'] as const
}

export function useOptionsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.account>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.account>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.account>['options']>[0] } },
      ) => {
        const { data, error } = await client.account(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockKey() {
  return ['block', '/block'] as const
}

export function useGetBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.block.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.block.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetBlockKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.block.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.block.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetBlockKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsBlockKey() {
  return ['block', '/block', 'OPTIONS'] as const
}

export function useOptionsBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.block.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.block.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.block.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.block.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.block.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.block.options>[0] } },
      ) => {
        const { data, error } = await client.block.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockIdKey(params: Parameters<typeof client.block>[0]) {
  return ['block', '/block/{id}', params] as const
}

export function useGetBlockId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.block>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBlockIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.block>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBlockIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsBlockIdKey() {
  return ['block', '/block/{id}', 'OPTIONS'] as const
}

export function useOptionsBlockId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.block>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.block>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.block>['options']>[0] } },
      ) => {
        const { data, error } = await client.block(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockIdTransactionKey(params: Parameters<typeof client.block>[0]) {
  return ['block', '/block/{id}/transaction', params] as const
}

export function useGetBlockIdTransaction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.block>['transaction']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockIdTransactionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block(params).transaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockIdTransaction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.block>['transaction']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockIdTransactionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block(params).transaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsBlockIdTransactionKey() {
  return ['block', '/block/{id}/transaction', 'OPTIONS'] as const
}

export function useOptionsBlockIdTransaction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.block>['transaction']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsBlockIdTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.block>['transaction']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.block>['transaction']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.block(params).transaction.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockIdTransactionIndexKey(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
) {
  return ['block', '/block/{id}/transaction/{index}', params, params2] as const
}

export function useGetBlockIdTransactionIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockIdTransactionIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block(params).transaction(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockIdTransactionIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockIdTransactionIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.block(params).transaction(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsBlockIdTransactionIndexKey() {
  return ['block', '/block/{id}/transaction/{index}', 'OPTIONS'] as const
}

export function useOptionsBlockIdTransactionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.block>['transaction']>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsBlockIdTransactionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.block>['transaction']>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.block>['transaction']>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.block(params).transaction(params2).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockchainKey() {
  return ['blockchain', '/blockchain'] as const
}

export function useGetBlockchain<
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.blockchain.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBlockchainKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.blockchain.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockchain<
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.blockchain.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBlockchainKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.blockchain.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsBlockchainKey() {
  return ['blockchain', '/blockchain', 'OPTIONS'] as const
}

export function useOptionsBlockchain<
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.blockchain.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.blockchain.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsBlockchainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.blockchain.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.blockchain.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.blockchain.options>[0] } },
      ) => {
        const { data, error } = await client.blockchain.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockchainIdKey(params: Parameters<typeof client.blockchain>[0]) {
  return ['blockchain', '/blockchain/{id}', params] as const
}

export function useGetBlockchainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blockchain>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.blockchain>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBlockchainIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.blockchain(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockchainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blockchain>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.blockchain>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBlockchainIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.blockchain(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsBlockchainIdKey() {
  return ['blockchain', '/blockchain/{id}', 'OPTIONS'] as const
}

export function useOptionsBlockchainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blockchain>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.blockchain>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsBlockchainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.blockchain>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.blockchain>['options']>[0] } },
      ) => {
        const { data, error } = await client.blockchain(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContractKey() {
  return ['contract', '/contract', 'POST'] as const
}

export function usePostContract<
  TError = Exclude<Awaited<ReturnType<typeof client.contract.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contract.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.contract.post>[0]
      options?: Parameters<typeof client.contract.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contract.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.contract.post>[0]
        options?: Parameters<typeof client.contract.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.contract.post>[0]
            options?: Parameters<typeof client.contract.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contract.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsContractKey() {
  return ['contract', '/contract', 'OPTIONS'] as const
}

export function useOptionsContract<
  TError = Exclude<Awaited<ReturnType<typeof client.contract.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contract.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.contract.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsContractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contract.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.contract.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.contract.options>[0] } },
      ) => {
        const { data, error } = await client.contract.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContractIdKey(params: Parameters<typeof client.contract>[0]) {
  return ['contract', '/contract/{id}', params] as const
}

export function useGetContractId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contract>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContractIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contract(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContractId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contract>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContractIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contract(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContractIdKey() {
  return ['contract', '/contract/{id}', 'POST'] as const
}

export function usePostContractId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.contract>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contract>['post']>[0]
        options?: Parameters<ReturnType<typeof client.contract>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContractIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contract>['post']>[0]
        options?: Parameters<ReturnType<typeof client.contract>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.contract>['post']>[0]
            options?: Parameters<ReturnType<typeof client.contract>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contract(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsContractIdKey() {
  return ['contract', '/contract/{id}', 'OPTIONS'] as const
}

export function useOptionsContractId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contract>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.contract>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsContractIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.contract>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.contract>['options']>[0] } },
      ) => {
        const { data, error } = await client.contract(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsEchoKey() {
  return ['echo', '/echo', 'OPTIONS'] as const
}

export function useOptionsEcho<
  TError = Exclude<Awaited<ReturnType<typeof client.echo.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.echo.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.echo.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsEchoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.echo.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.echo.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.echo.options>[0] } },
      ) => {
        const { data, error } = await client.echo.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetErc20Key() {
  return ['erc20', '/erc20'] as const
}

export function useGetErc20<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.erc20.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetErc20Key() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.erc20.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetErc20<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.erc20.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetErc20Key() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.erc20.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostErc20Key() {
  return ['erc20', '/erc20', 'POST'] as const
}

export function usePostErc20<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.erc20.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.erc20.post>[0]
      options?: Parameters<typeof client.erc20.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostErc20Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.erc20.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.erc20.post>[0]
        options?: Parameters<typeof client.erc20.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.erc20.post>[0]
            options?: Parameters<typeof client.erc20.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.erc20.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsErc20Key() {
  return ['erc20', '/erc20', 'OPTIONS'] as const
}

export function useOptionsErc20<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.erc20.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.erc20.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsErc20Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.erc20.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.erc20.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.erc20.options>[0] } },
      ) => {
        const { data, error } = await client.erc20.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetErc20AddressKey(params: Parameters<typeof client.erc20>[0]) {
  return ['erc20', '/erc20/{address}', params] as const
}

export function useGetErc20Address<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.erc20>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.erc20>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetErc20AddressKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.erc20(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetErc20Address<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.erc20>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.erc20>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetErc20AddressKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.erc20(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostErc20AddressKey() {
  return ['erc20', '/erc20/{address}', 'POST'] as const
}

export function usePostErc20Address<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.erc20>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.erc20>['post']>[0]
        options?: Parameters<ReturnType<typeof client.erc20>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostErc20AddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.erc20>['post']>[0]
        options?: Parameters<ReturnType<typeof client.erc20>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.erc20>['post']>[0]
            options?: Parameters<ReturnType<typeof client.erc20>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.erc20(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsErc20AddressKey() {
  return ['erc20', '/erc20/{address}', 'OPTIONS'] as const
}

export function useOptionsErc20Address<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.erc20>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.erc20>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsErc20AddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.erc20>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.erc20>['options']>[0] } },
      ) => {
        const { data, error } = await client.erc20(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeyKey(options?: Parameters<typeof client.key.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['key', '/key', keyArgs] as const
}

export function useGetKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeyKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeyKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKeyKey() {
  return ['key', '/key', 'POST'] as const
}

export function usePostKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.key.post>[0]
      options?: Parameters<typeof client.key.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.key.post>[0]
        options?: Parameters<typeof client.key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.key.post>[0]
            options?: Parameters<typeof client.key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsKeyKey() {
  return ['key', '/key', 'OPTIONS'] as const
}

export function useOptionsKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.key.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.key.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.key.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.key.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.key.options>[0] } },
      ) => {
        const { data, error } = await client.key.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKeyKeyKey() {
  return ['key', '/key/{key}', 'DELETE'] as const
}

export function useDeleteKeyKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.key>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.key>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.key>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.key(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsKeyKeyKey() {
  return ['key', '/key/{key}', 'OPTIONS'] as const
}

export function useOptionsKeyKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.key>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.key>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsKeyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.key>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.key>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.key>['options']>[0] } },
      ) => {
        const { data, error } = await client.key(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionKey() {
  return ['transaction', '/transaction', 'POST'] as const
}

export function usePostTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.transaction.post>[0]
      options?: Parameters<typeof client.transaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.transaction.post>[0]
        options?: Parameters<typeof client.transaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.transaction.post>[0]
            options?: Parameters<typeof client.transaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsTransactionKey() {
  return ['transaction', '/transaction', 'OPTIONS'] as const
}

export function useOptionsTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transaction.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.transaction.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transaction.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.transaction.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.transaction.options>[0] } },
      ) => {
        const { data, error } = await client.transaction.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionHashKey(params: Parameters<typeof client.transaction>[0]) {
  return ['transaction', '/transaction/{hash}', params] as const
}

export function useGetTransactionHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transaction>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionHashKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transaction(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transaction>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionHashKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transaction(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsTransactionHashKey() {
  return ['transaction', '/transaction/{hash}', 'OPTIONS'] as const
}

export function useOptionsTransactionHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transaction>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransactionHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transaction>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.transaction>['options']>[0] } },
      ) => {
        const { data, error } = await client.transaction(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionHashReceiptKey(params: Parameters<typeof client.transaction>[0]) {
  return ['transaction', '/transaction/{hash}/receipt', params] as const
}

export function useGetTransactionHashReceipt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transaction>['receipt']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionHashReceiptKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transaction(params).receipt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionHashReceipt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transaction>['receipt']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionHashReceiptKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transaction(params).receipt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsTransactionHashReceiptKey() {
  return ['transaction', '/transaction/{hash}/receipt', 'OPTIONS'] as const
}

export function useOptionsTransactionHashReceipt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transaction>['receipt']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransactionHashReceiptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transaction>['receipt']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.transaction>['receipt']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.transaction(params).receipt.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVersionKey() {
  return ['version', '/version'] as const
}

export function useGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsVersionKey() {
  return ['version', '/version', 'OPTIONS'] as const
}

export function useOptionsVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.version.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.version.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.version.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.version.options>[0] } },
      ) => {
        const { data, error } = await client.version.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletKey() {
  return ['wallet', '/wallet'] as const
}

export function useGetWallet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wallet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWalletKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWallet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wallet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWalletKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletKey() {
  return ['wallet', '/wallet', 'POST'] as const
}

export function usePostWallet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.wallet.post>[0]
      options?: Parameters<typeof client.wallet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.wallet.post>[0]
        options?: Parameters<typeof client.wallet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.wallet.post>[0]
            options?: Parameters<typeof client.wallet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWalletKey() {
  return ['wallet', '/wallet', 'OPTIONS'] as const
}

export function useOptionsWallet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.wallet.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWalletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.wallet.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.wallet.options>[0] } },
      ) => {
        const { data, error } = await client.wallet.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletAccountKey() {
  return ['wallet', '/wallet/account'] as const
}

export function useGetWalletAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wallet.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWalletAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wallet.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWalletAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletAccountKey() {
  return ['wallet', '/wallet/account', 'POST'] as const
}

export function usePostWalletAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.account.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.wallet.account.post>[0]
      options?: Parameters<typeof client.wallet.account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.account.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.wallet.account.post>[0]
        options?: Parameters<typeof client.wallet.account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.wallet.account.post>[0]
            options?: Parameters<typeof client.wallet.account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWalletAccountKey() {
  return ['wallet', '/wallet/account', 'OPTIONS'] as const
}

export function useOptionsWalletAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.account.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.wallet.account.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWalletAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.account.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.wallet.account.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.wallet.account.options>[0] } },
      ) => {
        const { data, error } = await client.wallet.account.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletAccountIdKey(params: Parameters<typeof client.wallet.account>[0]) {
  return ['wallet', '/wallet/account/{id}', params] as const
}

export function useGetWalletAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet.account>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet.account(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet.account>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet.account(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsWalletAccountIdKey() {
  return ['wallet', '/wallet/account/{id}', 'OPTIONS'] as const
}

export function useOptionsWalletAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.wallet.account>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWalletAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.wallet.account>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<ReturnType<typeof client.wallet.account>['options']>[0] }
        },
      ) => {
        const { data, error } = await client.wallet.account(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletAccountIdContractKey() {
  return ['wallet', '/wallet/account/{id}/contract', 'POST'] as const
}

export function usePostWalletAccountIdContract<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletAccountIdContractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet
          .account(params)
          .contract.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletAccountIdErc20Key() {
  return ['wallet', '/wallet/account/{id}/erc20', 'POST'] as const
}

export function usePostWalletAccountIdErc20<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletAccountIdErc20Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet
          .account(params)
          .erc20.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletAccountIdPayKey() {
  return ['wallet', '/wallet/account/{id}/pay', 'POST'] as const
}

export function usePostWalletAccountIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletAccountIdPayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.account(params).pay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWalletAccountIdPayKey() {
  return ['wallet', '/wallet/account/{id}/pay', 'OPTIONS'] as const
}

export function useOptionsWalletAccountIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWalletAccountIdPayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.wallet.account(params).pay.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
