import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getInsKey() {
  return ['ins'] as const
}

export function getNtp1Key() {
  return ['ntp1'] as const
}

export function getTestnetKey() {
  return ['testnet'] as const
}

export function getPostIndexKey() {
  return ['', '/', 'POST'] as const
}

export function usePostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.post>[0]
            options?: Parameters<typeof client.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInsAddrAddressKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}', params] as const
}

export function useGetInsAddrAddress<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsAddrAddress<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsAddrAddressBalanceKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}/balance', params] as const
}

export function useGetInsAddrAddressBalance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['balance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsAddrAddressBalance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['balance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsAddrAddressTotalReceivedKey(
  params: Parameters<typeof client.ins.addr>[0],
) {
  return ['ins', '/ins/addr/{address}/totalReceived', params] as const
}

export function useGetInsAddrAddressTotalReceived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalReceived']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressTotalReceivedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).totalReceived.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsAddrAddressTotalReceived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalReceived']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressTotalReceivedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).totalReceived.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsAddrAddressTotalSentKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}/totalSent', params] as const
}

export function useGetInsAddrAddressTotalSent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalSent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressTotalSentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).totalSent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsAddrAddressTotalSent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalSent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressTotalSentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).totalSent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsAddrAddressUnconfirmedBalanceKey(
  params: Parameters<typeof client.ins.addr>[0],
) {
  return ['ins', '/ins/addr/{address}/unconfirmedBalance', params] as const
}

export function useGetInsAddrAddressUnconfirmedBalance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressUnconfirmedBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).unconfirmedBalance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsAddrAddressUnconfirmedBalance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressUnconfirmedBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).unconfirmedBalance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsAddrAddressUtxoKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}/utxo', params] as const
}

export function useGetInsAddrAddressUtxo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressUtxoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).utxo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsAddrAddressUtxo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsAddrAddressUtxoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.addr(params).utxo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsBlockIndexBlockindexKey(
  params: Parameters<(typeof client.ins)['block-index']>[0],
) {
  return ['ins', '/ins/block-index/{blockindex}', params] as const
}

export function useGetInsBlockIndexBlockindex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ins)['block-index']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ins)['block-index']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsBlockIndexBlockindexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins['block-index'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsBlockIndexBlockindex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ins)['block-index']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ins)['block-index']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsBlockIndexBlockindexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins['block-index'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsBlockBlockhashKey(params: Parameters<typeof client.ins.block>[0]) {
  return ['ins', '/ins/block/{blockhash}', params] as const
}

export function useGetInsBlockBlockhash<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsBlockBlockhashKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.block(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsBlockBlockhash<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsBlockBlockhashKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.block(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsRawtxTxidKey(params: Parameters<typeof client.ins.rawtx>[0]) {
  return ['ins', '/ins/rawtx/{txid}', params] as const
}

export function useGetInsRawtxTxid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.rawtx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsRawtxTxidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.rawtx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsRawtxTxid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.rawtx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsRawtxTxidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.rawtx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsStatusKey(options?: Parameters<typeof client.ins.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ins', '/ins/status', keyArgs] as const
}

export function useGetInsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ins.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ins.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsSyncKey() {
  return ['ins', '/ins/sync'] as const
}

export function useGetInsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.sync.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ins.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsSyncKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.sync.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ins.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsSyncKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInsTxSendKey() {
  return ['ins', '/ins/tx/send', 'POST'] as const
}

export function usePostInsTxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.tx.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.tx.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ins.tx.send.post>[0]
      options?: Parameters<typeof client.ins.tx.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsTxSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ins.tx.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ins.tx.send.post>[0]
        options?: Parameters<typeof client.ins.tx.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ins.tx.send.post>[0]
            options?: Parameters<typeof client.ins.tx.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ins.tx.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInsTxTxidKey(params: Parameters<typeof client.ins.tx>[0]) {
  return ['ins', '/ins/tx/{txid}', params] as const
}

export function useGetInsTxTxid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.tx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsTxTxidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.tx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsTxTxid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.tx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsTxTxidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.tx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsTxsKey(options?: Parameters<typeof client.ins.txs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ins', '/ins/txs', keyArgs] as const
}

export function useGetInsTxs<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.txs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ins.txs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsTxsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.txs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsTxs<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.txs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ins.txs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsTxsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ins.txs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNtp1AddressinfoAddressKey(
  params: Parameters<typeof client.ntp1.addressinfo>[0],
) {
  return ['ntp1', '/ntp1/addressinfo/{address}', params] as const
}

export function useGetNtp1AddressinfoAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.addressinfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.addressinfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1AddressinfoAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.addressinfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNtp1AddressinfoAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.addressinfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.addressinfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1AddressinfoAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.addressinfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNtp1BroadcastKey() {
  return ['ntp1', '/ntp1/broadcast', 'POST'] as const
}

export function usePostNtp1Broadcast<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ntp1.broadcast.post>[0]
      options?: Parameters<typeof client.ntp1.broadcast.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNtp1BroadcastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ntp1.broadcast.post>[0]
        options?: Parameters<typeof client.ntp1.broadcast.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ntp1.broadcast.post>[0]
            options?: Parameters<typeof client.ntp1.broadcast.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ntp1.broadcast.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNtp1BurntokenKey() {
  return ['ntp1', '/ntp1/burntoken', 'POST'] as const
}

export function usePostNtp1Burntoken<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ntp1.burntoken.post>[0]
      options?: Parameters<typeof client.ntp1.burntoken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNtp1BurntokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ntp1.burntoken.post>[0]
        options?: Parameters<typeof client.ntp1.burntoken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ntp1.burntoken.post>[0]
            options?: Parameters<typeof client.ntp1.burntoken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ntp1.burntoken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNtp1IssueKey() {
  return ['ntp1', '/ntp1/issue', 'POST'] as const
}

export function usePostNtp1Issue<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.issue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ntp1.issue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ntp1.issue.post>[0]
      options?: Parameters<typeof client.ntp1.issue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNtp1IssueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ntp1.issue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ntp1.issue.post>[0]
        options?: Parameters<typeof client.ntp1.issue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ntp1.issue.post>[0]
            options?: Parameters<typeof client.ntp1.issue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ntp1.issue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNtp1SendtokenKey() {
  return ['ntp1', '/ntp1/sendtoken', 'POST'] as const
}

export function usePostNtp1Sendtoken<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ntp1.sendtoken.post>[0]
      options?: Parameters<typeof client.ntp1.sendtoken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNtp1SendtokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ntp1.sendtoken.post>[0]
        options?: Parameters<typeof client.ntp1.sendtoken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ntp1.sendtoken.post>[0]
            options?: Parameters<typeof client.ntp1.sendtoken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ntp1.sendtoken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNtp1StakeholdersTokenidKey(
  params: Parameters<typeof client.ntp1.stakeholders>[0],
) {
  return ['ntp1', '/ntp1/stakeholders/{tokenid}', params] as const
}

export function useGetNtp1StakeholdersTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.stakeholders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.stakeholders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1StakeholdersTokenidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.stakeholders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNtp1StakeholdersTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.stakeholders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.stakeholders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1StakeholdersTokenidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.stakeholders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNtp1TokenidTokensymbolKey(params: Parameters<typeof client.ntp1.tokenid>[0]) {
  return ['ntp1', '/ntp1/tokenid/{tokensymbol}', params] as const
}

export function useGetNtp1TokenidTokensymbol<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenid>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.tokenid>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TokenidTokensymbolKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.tokenid(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNtp1TokenidTokensymbol<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenid>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.tokenid>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TokenidTokensymbolKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.tokenid(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNtp1TokenmetadataTokenidKey(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ntp1', '/ntp1/tokenmetadata/{tokenid}', params, keyArgs] as const
}

export function useGetNtp1TokenmetadataTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TokenmetadataTokenidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.tokenmetadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNtp1TokenmetadataTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TokenmetadataTokenidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.tokenmetadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNtp1TokenmetadataTokenidUtxoKey(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ntp1', '/ntp1/tokenmetadata/{tokenid}/{utxo}', params, params2, keyArgs] as const
}

export function useGetNtp1TokenmetadataTokenidUtxo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TokenmetadataTokenidUtxoKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.tokenmetadata(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNtp1TokenmetadataTokenidUtxo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TokenmetadataTokenidUtxoKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.tokenmetadata(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNtp1TransactioninfoTxidKey(
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
) {
  return ['ntp1', '/ntp1/transactioninfo/{txid}', params] as const
}

export function useGetNtp1TransactioninfoTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.transactioninfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TransactioninfoTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.transactioninfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNtp1TransactioninfoTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ntp1.transactioninfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNtp1TransactioninfoTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ntp1.transactioninfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetFaucetKey(options: Parameters<typeof client.testnet.faucet.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/faucet', keyArgs] as const
}

export function useGetTestnetFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.faucet.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.testnet.faucet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetFaucetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.faucet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.faucet.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.testnet.faucet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetFaucetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.faucet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsAddrAddressKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}', params] as const
}

export function useGetTestnetInsAddrAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsAddrAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsAddrAddressBalanceKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/balance', params] as const
}

export function useGetTestnetInsAddrAddressBalance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsAddrAddressBalance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsAddrAddressTotalReceivedKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/totalReceived', params] as const
}

export function useGetTestnetInsAddrAddressTotalReceived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressTotalReceivedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins
          .addr(params)
          .totalReceived.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsAddrAddressTotalReceived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressTotalReceivedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins
          .addr(params)
          .totalReceived.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsAddrAddressTotalSentKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/totalSent', params] as const
}

export function useGetTestnetInsAddrAddressTotalSent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressTotalSentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).totalSent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsAddrAddressTotalSent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressTotalSentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).totalSent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsAddrAddressUnconfirmedBalanceKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/unconfirmedBalance', params] as const
}

export function useGetTestnetInsAddrAddressUnconfirmedBalance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressUnconfirmedBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins
          .addr(params)
          .unconfirmedBalance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsAddrAddressUnconfirmedBalance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressUnconfirmedBalanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins
          .addr(params)
          .unconfirmedBalance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsAddrAddressUtxoKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/utxo', params] as const
}

export function useGetTestnetInsAddrAddressUtxo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressUtxoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).utxo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsAddrAddressUtxo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsAddrAddressUtxoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.addr(params).utxo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsBlockIndexBlockindexKey(
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
) {
  return ['testnet', '/testnet/ins/block-index/{blockindex}', params] as const
}

export function useGetTestnetInsBlockIndexBlockindex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsBlockIndexBlockindexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins['block-index'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsBlockIndexBlockindex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsBlockIndexBlockindexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins['block-index'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsBlockBlockhashKey(
  params: Parameters<typeof client.testnet.ins.block>[0],
) {
  return ['testnet', '/testnet/ins/block/{blockhash}', params] as const
}

export function useGetTestnetInsBlockBlockhash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.block>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsBlockBlockhashKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.block(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsBlockBlockhash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.block>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.block>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsBlockBlockhashKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.block(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsRawtxTxidKey(
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
) {
  return ['testnet', '/testnet/ins/rawtx/{txid}', params] as const
}

export function useGetTestnetInsRawtxTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.rawtx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsRawtxTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.rawtx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsRawtxTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.rawtx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsRawtxTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.rawtx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsStatusKey(
  options?: Parameters<typeof client.testnet.ins.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ins/status', keyArgs] as const
}

export function useGetTestnetInsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.testnet.ins.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.testnet.ins.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsSyncKey() {
  return ['testnet', '/testnet/ins/sync'] as const
}

export function useGetTestnetInsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.testnet.ins.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTestnetInsSyncKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.testnet.ins.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTestnetInsSyncKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestnetInsTxSendKey() {
  return ['testnet', '/testnet/ins/tx/send', 'POST'] as const
}

export function usePostTestnetInsTxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.testnet.ins.tx.send.post>[0]
      options?: Parameters<typeof client.testnet.ins.tx.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestnetInsTxSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.testnet.ins.tx.send.post>[0]
        options?: Parameters<typeof client.testnet.ins.tx.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.testnet.ins.tx.send.post>[0]
            options?: Parameters<typeof client.testnet.ins.tx.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testnet.ins.tx.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestnetInsTxTxidKey(params: Parameters<typeof client.testnet.ins.tx>[0]) {
  return ['testnet', '/testnet/ins/tx/{txid}', params] as const
}

export function useGetTestnetInsTxTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.tx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsTxTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.tx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsTxTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.tx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsTxTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.tx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetInsTxsKey(options?: Parameters<typeof client.testnet.ins.txs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ins/txs', keyArgs] as const
}

export function useGetTestnetInsTxs<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.testnet.ins.txs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsTxsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.txs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetInsTxs<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.testnet.ins.txs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetInsTxsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ins.txs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetNtp1AddressinfoAddressKey(
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
) {
  return ['testnet', '/testnet/ntp1/addressinfo/{address}', params] as const
}

export function useGetTestnetNtp1AddressinfoAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1AddressinfoAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.addressinfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetNtp1AddressinfoAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1AddressinfoAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.addressinfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestnetNtp1BroadcastKey() {
  return ['testnet', '/testnet/ntp1/broadcast', 'POST'] as const
}

export function usePostTestnetNtp1Broadcast<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.testnet.ntp1.broadcast.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.broadcast.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestnetNtp1BroadcastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.testnet.ntp1.broadcast.post>[0]
        options?: Parameters<typeof client.testnet.ntp1.broadcast.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.testnet.ntp1.broadcast.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.broadcast.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testnet.ntp1.broadcast.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestnetNtp1BurntokenKey() {
  return ['testnet', '/testnet/ntp1/burntoken', 'POST'] as const
}

export function usePostTestnetNtp1Burntoken<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.testnet.ntp1.burntoken.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.burntoken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestnetNtp1BurntokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.testnet.ntp1.burntoken.post>[0]
        options?: Parameters<typeof client.testnet.ntp1.burntoken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.testnet.ntp1.burntoken.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.burntoken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testnet.ntp1.burntoken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestnetNtp1IssueKey() {
  return ['testnet', '/testnet/ntp1/issue', 'POST'] as const
}

export function usePostTestnetNtp1Issue<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.testnet.ntp1.issue.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.issue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestnetNtp1IssueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.testnet.ntp1.issue.post>[0]
        options?: Parameters<typeof client.testnet.ntp1.issue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.testnet.ntp1.issue.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.issue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testnet.ntp1.issue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestnetNtp1SendtokenKey() {
  return ['testnet', '/testnet/ntp1/sendtoken', 'POST'] as const
}

export function usePostTestnetNtp1Sendtoken<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.testnet.ntp1.sendtoken.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.sendtoken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestnetNtp1SendtokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.testnet.ntp1.sendtoken.post>[0]
        options?: Parameters<typeof client.testnet.ntp1.sendtoken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.testnet.ntp1.sendtoken.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.sendtoken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testnet.ntp1.sendtoken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestnetNtp1StakeholdersTokenidKey(
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
) {
  return ['testnet', '/testnet/ntp1/stakeholders/{tokenid}', params] as const
}

export function useGetTestnetNtp1StakeholdersTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1StakeholdersTokenidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.stakeholders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetNtp1StakeholdersTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1StakeholdersTokenidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.stakeholders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetNtp1TokenidTokensymbolKey(
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
) {
  return ['testnet', '/testnet/ntp1/tokenid/{tokensymbol}', params] as const
}

export function useGetTestnetNtp1TokenidTokensymbol<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TokenidTokensymbolKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.tokenid(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetNtp1TokenidTokensymbol<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TokenidTokensymbolKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.tokenid(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetNtp1TokenmetadataTokenidKey(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ntp1/tokenmetadata/{tokenid}', params, keyArgs] as const
}

export function useGetTestnetNtp1TokenmetadataTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TokenmetadataTokenidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.tokenmetadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetNtp1TokenmetadataTokenid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TokenmetadataTokenidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.tokenmetadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetNtp1TokenmetadataTokenidUtxoKey(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'testnet',
    '/testnet/ntp1/tokenmetadata/{tokenid}/{utxo}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetTestnetNtp1TokenmetadataTokenidUtxo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TokenmetadataTokenidUtxoKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1
          .tokenmetadata(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetNtp1TokenmetadataTokenidUtxo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TokenmetadataTokenidUtxoKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1
          .tokenmetadata(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTestnetNtp1TransactioninfoTxidKey(
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
) {
  return ['testnet', '/testnet/ntp1/transactioninfo/{txid}', params] as const
}

export function useGetTestnetNtp1TransactioninfoTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TransactioninfoTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.transactioninfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestnetNtp1TransactioninfoTxid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestnetNtp1TransactioninfoTxidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.testnet.ntp1.transactioninfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
