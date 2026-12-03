import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostClearAddressMutationKey() {
  return ['clearAddress', '/clearAddress', 'POST'] as const
}

export function getPostClearAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clearAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clearAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clearAddress.post>[0]
      options: Parameters<typeof client.clearAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClearAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clearAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClearAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.clearAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.clearAddress.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.clearAddress.post>[0]
            options: Parameters<typeof client.clearAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClearAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteAddressMutationKey() {
  return ['deleteAddress', '/deleteAddress', 'POST'] as const
}

export function getPostDeleteAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteAddress.post>[0]
      options: Parameters<typeof client.deleteAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteAddress.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteAddress.post>[0]
            options: Parameters<typeof client.deleteAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportAddressMutationKey() {
  return ['exportAddress', '/exportAddress', 'POST'] as const
}

export function getPostExportAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exportAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exportAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exportAddress.post>[0]
      options: Parameters<typeof client.exportAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exportAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.exportAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exportAddress.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exportAddress.post>[0]
            options: Parameters<typeof client.exportAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExportAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetBlockMutationKey() {
  return ['getBlock', '/getBlock', 'POST'] as const
}

export function getPostGetBlockMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getBlock.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getBlock.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getBlock.post>[0]
      options: Parameters<typeof client.getBlock.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getBlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.getBlock.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getBlock.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getBlock.post>[0]
            options: Parameters<typeof client.getBlock.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetBlockMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetEthereumBalanceMutationKey() {
  return ['getEthereumBalance', '/getEthereumBalance', 'POST'] as const
}

export function getPostGetEthereumBalanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getEthereumBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getEthereumBalance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getEthereumBalance.post>[0]
      options: Parameters<typeof client.getEthereumBalance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetEthereumBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getEthereumBalance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetEthereumBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.getEthereumBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getEthereumBalance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getEthereumBalance.post>[0]
            options: Parameters<typeof client.getEthereumBalance.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetEthereumBalanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetExchangeRateMutationKey() {
  return ['getExchangeRate', '/getExchangeRate', 'POST'] as const
}

export function getPostGetExchangeRateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getExchangeRate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getExchangeRate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getExchangeRate.post>[0]
      options: Parameters<typeof client.getExchangeRate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetExchangeRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getExchangeRate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetExchangeRate<
  TError = Exclude<Awaited<ReturnType<typeof client.getExchangeRate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getExchangeRate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getExchangeRate.post>[0]
            options: Parameters<typeof client.getExchangeRate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetExchangeRateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetGasPriceMutationKey() {
  return ['getGasPrice', '/getGasPrice', 'POST'] as const
}

export function getPostGetGasPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getGasPrice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getGasPrice.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getGasPrice.post>[0]
      options: Parameters<typeof client.getGasPrice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetGasPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getGasPrice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetGasPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.getGasPrice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getGasPrice.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getGasPrice.post>[0]
            options: Parameters<typeof client.getGasPrice.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetGasPriceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetLastBlockNumberMutationKey() {
  return ['getLastBlockNumber', '/getLastBlockNumber', 'POST'] as const
}

export function getPostGetLastBlockNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastBlockNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getLastBlockNumber.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getLastBlockNumber.post>[0]
      options: Parameters<typeof client.getLastBlockNumber.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetLastBlockNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getLastBlockNumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetLastBlockNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastBlockNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getLastBlockNumber.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.getLastBlockNumber.post>[0]
            options: Parameters<typeof client.getLastBlockNumber.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetLastBlockNumberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTokenMutationKey() {
  return ['getToken', '/getToken', 'POST'] as const
}

export function getPostGetTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getToken.post>[0]
      options: Parameters<typeof client.getToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetToken<
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getToken.post>[0]
            options: Parameters<typeof client.getToken.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTokenBalanceMutationKey() {
  return ['getTokenBalance', '/getTokenBalance', 'POST'] as const
}

export function getPostGetTokenBalanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTokenBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getTokenBalance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getTokenBalance.post>[0]
      options: Parameters<typeof client.getTokenBalance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTokenBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getTokenBalance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTokenBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.getTokenBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getTokenBalance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getTokenBalance.post>[0]
            options: Parameters<typeof client.getTokenBalance.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetTokenBalanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTransactionsMutationKey() {
  return ['getTransactions', '/getTransactions', 'POST'] as const
}

export function getPostGetTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getTransactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getTransactions.post>[0]
      options: Parameters<typeof client.getTransactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getTransactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getTransactions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getTransactions.post>[0]
            options: Parameters<typeof client.getTransactions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostImportAddressMutationKey() {
  return ['importAddress', '/importAddress', 'POST'] as const
}

export function getPostImportAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.importAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.importAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.importAddress.post>[0]
      options: Parameters<typeof client.importAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.importAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImportAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.importAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.importAddress.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.importAddress.post>[0]
            options: Parameters<typeof client.importAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImportAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListAddressesMutationKey() {
  return ['listAddresses', '/listAddresses', 'POST'] as const
}

export function getPostListAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listAddresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listAddresses.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listAddresses.post>[0]
      options: Parameters<typeof client.listAddresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listAddresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.listAddresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listAddresses.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.listAddresses.post>[0]
            options: Parameters<typeof client.listAddresses.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListAddressesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListFailedIPNsMutationKey() {
  return ['listFailedIPNs', '/listFailedIPNs', 'POST'] as const
}

export function getPostListFailedIPNsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listFailedIPNs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listFailedIPNs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listFailedIPNs.post>[0]
      options: Parameters<typeof client.listFailedIPNs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListFailedIPNsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listFailedIPNs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListFailedIPNs<
  TError = Exclude<Awaited<ReturnType<typeof client.listFailedIPNs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listFailedIPNs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.listFailedIPNs.post>[0]
            options: Parameters<typeof client.listFailedIPNs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListFailedIPNsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListSubscribedAddressesMutationKey() {
  return ['listSubscribedAddresses', '/listSubscribedAddresses', 'POST'] as const
}

export function getPostListSubscribedAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.listSubscribedAddresses.post>[0]
      options: Parameters<typeof client.listSubscribedAddresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSubscribedAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSubscribedAddresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSubscribedAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSubscribedAddresses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.listSubscribedAddresses.post>[0]
            options: Parameters<typeof client.listSubscribedAddresses.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListSubscribedAddressesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNewAddressMutationKey() {
  return ['newAddress', '/newAddress', 'POST'] as const
}

export function getPostNewAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.newAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.newAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.newAddress.post>[0]
      options: Parameters<typeof client.newAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNewAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.newAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNewAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.newAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.newAddress.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.newAddress.post>[0]
            options: Parameters<typeof client.newAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNewAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostResendFailedIPNMutationKey() {
  return ['resendFailedIPN', '/resendFailedIPN', 'POST'] as const
}

export function getPostResendFailedIPNMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resendFailedIPN.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resendFailedIPN.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resendFailedIPN.post>[0]
      options: Parameters<typeof client.resendFailedIPN.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResendFailedIPNMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resendFailedIPN.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostResendFailedIPN<
  TError = Exclude<Awaited<ReturnType<typeof client.resendFailedIPN.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resendFailedIPN.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resendFailedIPN.post>[0]
            options: Parameters<typeof client.resendFailedIPN.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostResendFailedIPNMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendEthereumMutationKey() {
  return ['sendEthereum', '/sendEthereum', 'POST'] as const
}

export function getPostSendEthereumMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendEthereum.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendEthereum.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendEthereum.post>[0]
      options: Parameters<typeof client.sendEthereum.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendEthereumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendEthereum.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendEthereum<
  TError = Exclude<Awaited<ReturnType<typeof client.sendEthereum.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendEthereum.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendEthereum.post>[0]
            options: Parameters<typeof client.sendEthereum.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendEthereumMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendTokenMutationKey() {
  return ['sendToken', '/sendToken', 'POST'] as const
}

export function getPostSendTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendToken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendToken.post>[0]
      options: Parameters<typeof client.sendToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendToken<
  TError = Exclude<Awaited<ReturnType<typeof client.sendToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendToken.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendToken.post>[0]
            options: Parameters<typeof client.sendToken.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubscribeAddressMutationKey() {
  return ['subscribeAddress', '/subscribeAddress', 'POST'] as const
}

export function getPostSubscribeAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribeAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribeAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscribeAddress.post>[0]
      options: Parameters<typeof client.subscribeAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscribeAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribeAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscribeAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribeAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscribeAddress.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subscribeAddress.post>[0]
            options: Parameters<typeof client.subscribeAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscribeAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnsubscribeAddressMutationKey() {
  return ['unsubscribeAddress', '/unsubscribeAddress', 'POST'] as const
}

export function getPostUnsubscribeAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unsubscribeAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.unsubscribeAddress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.unsubscribeAddress.post>[0]
      options: Parameters<typeof client.unsubscribeAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnsubscribeAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unsubscribeAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnsubscribeAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.unsubscribeAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unsubscribeAddress.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unsubscribeAddress.post>[0]
            options: Parameters<typeof client.unsubscribeAddress.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUnsubscribeAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
