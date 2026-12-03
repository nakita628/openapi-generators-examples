import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountHolderBalanceKey() {
  return ['accountHolderBalance'] as const
}

export function getAccountHolderTransactionListKey() {
  return ['accountHolderTransactionList'] as const
}

export function getDebitAccountHolderKey() {
  return ['debitAccountHolder'] as const
}

export function getPayoutAccountHolderKey() {
  return ['payoutAccountHolder'] as const
}

export function getRefundFundsTransferKey() {
  return ['refundFundsTransfer'] as const
}

export function getRefundNotPaidOutTransfersKey() {
  return ['refundNotPaidOutTransfers'] as const
}

export function getSetupBeneficiaryKey() {
  return ['setupBeneficiary'] as const
}

export function getTransferFundsKey() {
  return ['transferFunds'] as const
}

export function getPostAccountHolderBalanceKey() {
  return ['accountHolderBalance', '/accountHolderBalance', 'POST'] as const
}

export function usePostAccountHolderBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolderBalance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accountHolderBalance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accountHolderBalance.post>[0]
      options?: Parameters<typeof client.accountHolderBalance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountHolderBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accountHolderBalance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accountHolderBalance.post>[0]
        options?: Parameters<typeof client.accountHolderBalance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accountHolderBalance.post>[0]
            options?: Parameters<typeof client.accountHolderBalance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accountHolderBalance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountHolderTransactionListKey() {
  return ['accountHolderTransactionList', '/accountHolderTransactionList', 'POST'] as const
}

export function usePostAccountHolderTransactionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accountHolderTransactionList.post>[0]
      options?: Parameters<typeof client.accountHolderTransactionList.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountHolderTransactionListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accountHolderTransactionList.post>[0]
        options?: Parameters<typeof client.accountHolderTransactionList.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accountHolderTransactionList.post>[0]
            options?: Parameters<typeof client.accountHolderTransactionList.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accountHolderTransactionList.post(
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

export function getPostDebitAccountHolderKey() {
  return ['debitAccountHolder', '/debitAccountHolder', 'POST'] as const
}

export function usePostDebitAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.debitAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.debitAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.debitAccountHolder.post>[0]
      options?: Parameters<typeof client.debitAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDebitAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.debitAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.debitAccountHolder.post>[0]
        options?: Parameters<typeof client.debitAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.debitAccountHolder.post>[0]
            options?: Parameters<typeof client.debitAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.debitAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPayoutAccountHolderKey() {
  return ['payoutAccountHolder', '/payoutAccountHolder', 'POST'] as const
}

export function usePostPayoutAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.payoutAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payoutAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payoutAccountHolder.post>[0]
      options?: Parameters<typeof client.payoutAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayoutAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payoutAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payoutAccountHolder.post>[0]
        options?: Parameters<typeof client.payoutAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payoutAccountHolder.post>[0]
            options?: Parameters<typeof client.payoutAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payoutAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRefundFundsTransferKey() {
  return ['refundFundsTransfer', '/refundFundsTransfer', 'POST'] as const
}

export function usePostRefundFundsTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.refundFundsTransfer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.refundFundsTransfer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.refundFundsTransfer.post>[0]
      options?: Parameters<typeof client.refundFundsTransfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRefundFundsTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.refundFundsTransfer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.refundFundsTransfer.post>[0]
        options?: Parameters<typeof client.refundFundsTransfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.refundFundsTransfer.post>[0]
            options?: Parameters<typeof client.refundFundsTransfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.refundFundsTransfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRefundNotPaidOutTransfersKey() {
  return ['refundNotPaidOutTransfers', '/refundNotPaidOutTransfers', 'POST'] as const
}

export function usePostRefundNotPaidOutTransfers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.refundNotPaidOutTransfers.post>[0]
      options?: Parameters<typeof client.refundNotPaidOutTransfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRefundNotPaidOutTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.refundNotPaidOutTransfers.post>[0]
        options?: Parameters<typeof client.refundNotPaidOutTransfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.refundNotPaidOutTransfers.post>[0]
            options?: Parameters<typeof client.refundNotPaidOutTransfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.refundNotPaidOutTransfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupBeneficiaryKey() {
  return ['setupBeneficiary', '/setupBeneficiary', 'POST'] as const
}

export function usePostSetupBeneficiary<
  TError = Exclude<Awaited<ReturnType<typeof client.setupBeneficiary.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setupBeneficiary.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setupBeneficiary.post>[0]
      options?: Parameters<typeof client.setupBeneficiary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupBeneficiaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setupBeneficiary.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setupBeneficiary.post>[0]
        options?: Parameters<typeof client.setupBeneficiary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setupBeneficiary.post>[0]
            options?: Parameters<typeof client.setupBeneficiary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setupBeneficiary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferFundsKey() {
  return ['transferFunds', '/transferFunds', 'POST'] as const
}

export function usePostTransferFunds<
  TError = Exclude<Awaited<ReturnType<typeof client.transferFunds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transferFunds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transferFunds.post>[0]
      options?: Parameters<typeof client.transferFunds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferFundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transferFunds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transferFunds.post>[0]
        options?: Parameters<typeof client.transferFunds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transferFunds.post>[0]
            options?: Parameters<typeof client.transferFunds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transferFunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
