import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getClearAddressKey() {
  return ['clearAddress'] as const
}

export function getDeleteAddressKey() {
  return ['deleteAddress'] as const
}

export function getExportAddressKey() {
  return ['exportAddress'] as const
}

export function getGetBlockKey() {
  return ['getBlock'] as const
}

export function getGetEthereumBalanceKey() {
  return ['getEthereumBalance'] as const
}

export function getGetExchangeRateKey() {
  return ['getExchangeRate'] as const
}

export function getGetGasPriceKey() {
  return ['getGasPrice'] as const
}

export function getGetLastBlockNumberKey() {
  return ['getLastBlockNumber'] as const
}

export function getGetTokenKey() {
  return ['getToken'] as const
}

export function getGetTokenBalanceKey() {
  return ['getTokenBalance'] as const
}

export function getGetTransactionsKey() {
  return ['getTransactions'] as const
}

export function getImportAddressKey() {
  return ['importAddress'] as const
}

export function getListAddressesKey() {
  return ['listAddresses'] as const
}

export function getListFailedIPNsKey() {
  return ['listFailedIPNs'] as const
}

export function getListSubscribedAddressesKey() {
  return ['listSubscribedAddresses'] as const
}

export function getNewAddressKey() {
  return ['newAddress'] as const
}

export function getResendFailedIPNKey() {
  return ['resendFailedIPN'] as const
}

export function getSendEthereumKey() {
  return ['sendEthereum'] as const
}

export function getSendTokenKey() {
  return ['sendToken'] as const
}

export function getSubscribeAddressKey() {
  return ['subscribeAddress'] as const
}

export function getUnsubscribeAddressKey() {
  return ['unsubscribeAddress'] as const
}

export function getPostClearAddressKey() {
  return ['clearAddress', '/clearAddress', 'POST'] as const
}

export function usePostClearAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.clearAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.clearAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.clearAddress.post>[0]
      options: Parameters<typeof client.clearAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClearAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.clearAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.clearAddress.post>[0]
        options: Parameters<typeof client.clearAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.clearAddress.post>[0]
            options: Parameters<typeof client.clearAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.clearAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteAddressKey() {
  return ['deleteAddress', '/deleteAddress', 'POST'] as const
}

export function usePostDeleteAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteAddress.post>[0]
      options: Parameters<typeof client.deleteAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteAddress.post>[0]
        options: Parameters<typeof client.deleteAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteAddress.post>[0]
            options: Parameters<typeof client.deleteAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportAddressKey() {
  return ['exportAddress', '/exportAddress', 'POST'] as const
}

export function usePostExportAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.exportAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exportAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exportAddress.post>[0]
      options: Parameters<typeof client.exportAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exportAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exportAddress.post>[0]
        options: Parameters<typeof client.exportAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exportAddress.post>[0]
            options: Parameters<typeof client.exportAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exportAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetBlockKey() {
  return ['getBlock', '/getBlock', 'POST'] as const
}

export function usePostGetBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.getBlock.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getBlock.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getBlock.post>[0]
      options: Parameters<typeof client.getBlock.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getBlock.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getBlock.post>[0]
        options: Parameters<typeof client.getBlock.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getBlock.post>[0]
            options: Parameters<typeof client.getBlock.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getBlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetEthereumBalanceKey() {
  return ['getEthereumBalance', '/getEthereumBalance', 'POST'] as const
}

export function usePostGetEthereumBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.getEthereumBalance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getEthereumBalance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getEthereumBalance.post>[0]
      options: Parameters<typeof client.getEthereumBalance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetEthereumBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getEthereumBalance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getEthereumBalance.post>[0]
        options: Parameters<typeof client.getEthereumBalance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getEthereumBalance.post>[0]
            options: Parameters<typeof client.getEthereumBalance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getEthereumBalance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetExchangeRateKey() {
  return ['getExchangeRate', '/getExchangeRate', 'POST'] as const
}

export function usePostGetExchangeRate<
  TError = Exclude<Awaited<ReturnType<typeof client.getExchangeRate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getExchangeRate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getExchangeRate.post>[0]
      options: Parameters<typeof client.getExchangeRate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetExchangeRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getExchangeRate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getExchangeRate.post>[0]
        options: Parameters<typeof client.getExchangeRate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getExchangeRate.post>[0]
            options: Parameters<typeof client.getExchangeRate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getExchangeRate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetGasPriceKey() {
  return ['getGasPrice', '/getGasPrice', 'POST'] as const
}

export function usePostGetGasPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.getGasPrice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getGasPrice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getGasPrice.post>[0]
      options: Parameters<typeof client.getGasPrice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetGasPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getGasPrice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getGasPrice.post>[0]
        options: Parameters<typeof client.getGasPrice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getGasPrice.post>[0]
            options: Parameters<typeof client.getGasPrice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getGasPrice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetLastBlockNumberKey() {
  return ['getLastBlockNumber', '/getLastBlockNumber', 'POST'] as const
}

export function usePostGetLastBlockNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastBlockNumber.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getLastBlockNumber.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getLastBlockNumber.post>[0]
      options: Parameters<typeof client.getLastBlockNumber.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetLastBlockNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getLastBlockNumber.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getLastBlockNumber.post>[0]
        options: Parameters<typeof client.getLastBlockNumber.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getLastBlockNumber.post>[0]
            options: Parameters<typeof client.getLastBlockNumber.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getLastBlockNumber.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTokenKey() {
  return ['getToken', '/getToken', 'POST'] as const
}

export function usePostGetToken<
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getToken.post>[0]
      options: Parameters<typeof client.getToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getToken.post>[0]
        options: Parameters<typeof client.getToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getToken.post>[0]
            options: Parameters<typeof client.getToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTokenBalanceKey() {
  return ['getTokenBalance', '/getTokenBalance', 'POST'] as const
}

export function usePostGetTokenBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.getTokenBalance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getTokenBalance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getTokenBalance.post>[0]
      options: Parameters<typeof client.getTokenBalance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTokenBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getTokenBalance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getTokenBalance.post>[0]
        options: Parameters<typeof client.getTokenBalance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getTokenBalance.post>[0]
            options: Parameters<typeof client.getTokenBalance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getTokenBalance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTransactionsKey() {
  return ['getTransactions', '/getTransactions', 'POST'] as const
}

export function usePostGetTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTransactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getTransactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getTransactions.post>[0]
      options: Parameters<typeof client.getTransactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getTransactions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getTransactions.post>[0]
        options: Parameters<typeof client.getTransactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getTransactions.post>[0]
            options: Parameters<typeof client.getTransactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getTransactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImportAddressKey() {
  return ['importAddress', '/importAddress', 'POST'] as const
}

export function usePostImportAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.importAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.importAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.importAddress.post>[0]
      options: Parameters<typeof client.importAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImportAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.importAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.importAddress.post>[0]
        options: Parameters<typeof client.importAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.importAddress.post>[0]
            options: Parameters<typeof client.importAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.importAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListAddressesKey() {
  return ['listAddresses', '/listAddresses', 'POST'] as const
}

export function usePostListAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.listAddresses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAddresses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listAddresses.post>[0]
      options: Parameters<typeof client.listAddresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listAddresses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listAddresses.post>[0]
        options: Parameters<typeof client.listAddresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listAddresses.post>[0]
            options: Parameters<typeof client.listAddresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listAddresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListFailedIPNsKey() {
  return ['listFailedIPNs', '/listFailedIPNs', 'POST'] as const
}

export function usePostListFailedIPNs<
  TError = Exclude<Awaited<ReturnType<typeof client.listFailedIPNs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listFailedIPNs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listFailedIPNs.post>[0]
      options: Parameters<typeof client.listFailedIPNs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListFailedIPNsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listFailedIPNs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listFailedIPNs.post>[0]
        options: Parameters<typeof client.listFailedIPNs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listFailedIPNs.post>[0]
            options: Parameters<typeof client.listFailedIPNs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listFailedIPNs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListSubscribedAddressesKey() {
  return ['listSubscribedAddresses', '/listSubscribedAddresses', 'POST'] as const
}

export function usePostListSubscribedAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listSubscribedAddresses.post>[0]
      options: Parameters<typeof client.listSubscribedAddresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSubscribedAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listSubscribedAddresses.post>[0]
        options: Parameters<typeof client.listSubscribedAddresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listSubscribedAddresses.post>[0]
            options: Parameters<typeof client.listSubscribedAddresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSubscribedAddresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNewAddressKey() {
  return ['newAddress', '/newAddress', 'POST'] as const
}

export function usePostNewAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.newAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.newAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.newAddress.post>[0]
      options: Parameters<typeof client.newAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNewAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.newAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.newAddress.post>[0]
        options: Parameters<typeof client.newAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.newAddress.post>[0]
            options: Parameters<typeof client.newAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.newAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResendFailedIPNKey() {
  return ['resendFailedIPN', '/resendFailedIPN', 'POST'] as const
}

export function usePostResendFailedIPN<
  TError = Exclude<Awaited<ReturnType<typeof client.resendFailedIPN.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.resendFailedIPN.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resendFailedIPN.post>[0]
      options: Parameters<typeof client.resendFailedIPN.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResendFailedIPNKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.resendFailedIPN.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resendFailedIPN.post>[0]
        options: Parameters<typeof client.resendFailedIPN.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resendFailedIPN.post>[0]
            options: Parameters<typeof client.resendFailedIPN.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resendFailedIPN.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendEthereumKey() {
  return ['sendEthereum', '/sendEthereum', 'POST'] as const
}

export function usePostSendEthereum<
  TError = Exclude<Awaited<ReturnType<typeof client.sendEthereum.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendEthereum.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendEthereum.post>[0]
      options: Parameters<typeof client.sendEthereum.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendEthereumKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendEthereum.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendEthereum.post>[0]
        options: Parameters<typeof client.sendEthereum.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendEthereum.post>[0]
            options: Parameters<typeof client.sendEthereum.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendEthereum.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendTokenKey() {
  return ['sendToken', '/sendToken', 'POST'] as const
}

export function usePostSendToken<
  TError = Exclude<Awaited<ReturnType<typeof client.sendToken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendToken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendToken.post>[0]
      options: Parameters<typeof client.sendToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendToken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendToken.post>[0]
        options: Parameters<typeof client.sendToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendToken.post>[0]
            options: Parameters<typeof client.sendToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubscribeAddressKey() {
  return ['subscribeAddress', '/subscribeAddress', 'POST'] as const
}

export function usePostSubscribeAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribeAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscribeAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subscribeAddress.post>[0]
      options: Parameters<typeof client.subscribeAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscribeAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subscribeAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subscribeAddress.post>[0]
        options: Parameters<typeof client.subscribeAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subscribeAddress.post>[0]
            options: Parameters<typeof client.subscribeAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscribeAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnsubscribeAddressKey() {
  return ['unsubscribeAddress', '/unsubscribeAddress', 'POST'] as const
}

export function usePostUnsubscribeAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.unsubscribeAddress.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.unsubscribeAddress.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unsubscribeAddress.post>[0]
      options: Parameters<typeof client.unsubscribeAddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnsubscribeAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.unsubscribeAddress.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unsubscribeAddress.post>[0]
        options: Parameters<typeof client.unsubscribeAddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unsubscribeAddress.post>[0]
            options: Parameters<typeof client.unsubscribeAddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unsubscribeAddress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
