import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostAccountHolderBalanceMutationKey() {
  return ['accountHolderBalance', '/accountHolderBalance', 'POST'] as const
}

export function getPostAccountHolderBalanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolderBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accountHolderBalance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accountHolderBalance.post>[0]
      options?: Parameters<typeof client.accountHolderBalance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountHolderBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accountHolderBalance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountHolderBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolderBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accountHolderBalance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accountHolderBalance.post>[0]
            options?: Parameters<typeof client.accountHolderBalance.post>[1]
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
    const mutationDefaults = getPostAccountHolderBalanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountHolderTransactionListMutationKey() {
  return ['accountHolderTransactionList', '/accountHolderTransactionList', 'POST'] as const
}

export function getPostAccountHolderTransactionListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accountHolderTransactionList.post>[0]
      options?: Parameters<typeof client.accountHolderTransactionList.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountHolderTransactionListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accountHolderTransactionList.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountHolderTransactionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accountHolderTransactionList.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accountHolderTransactionList.post>[0]
            options?: Parameters<typeof client.accountHolderTransactionList.post>[1]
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
    const mutationDefaults = getPostAccountHolderTransactionListMutationOptions<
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

export function getPostDebitAccountHolderMutationKey() {
  return ['debitAccountHolder', '/debitAccountHolder', 'POST'] as const
}

export function getPostDebitAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.debitAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.debitAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.debitAccountHolder.post>[0]
      options?: Parameters<typeof client.debitAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebitAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.debitAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebitAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.debitAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.debitAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.debitAccountHolder.post>[0]
            options?: Parameters<typeof client.debitAccountHolder.post>[1]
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
    const mutationDefaults = getPostDebitAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPayoutAccountHolderMutationKey() {
  return ['payoutAccountHolder', '/payoutAccountHolder', 'POST'] as const
}

export function getPostPayoutAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payoutAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payoutAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payoutAccountHolder.post>[0]
      options?: Parameters<typeof client.payoutAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayoutAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payoutAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPayoutAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.payoutAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payoutAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payoutAccountHolder.post>[0]
            options?: Parameters<typeof client.payoutAccountHolder.post>[1]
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
    const mutationDefaults = getPostPayoutAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRefundFundsTransferMutationKey() {
  return ['refundFundsTransfer', '/refundFundsTransfer', 'POST'] as const
}

export function getPostRefundFundsTransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.refundFundsTransfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.refundFundsTransfer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.refundFundsTransfer.post>[0]
      options?: Parameters<typeof client.refundFundsTransfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRefundFundsTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.refundFundsTransfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRefundFundsTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.refundFundsTransfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.refundFundsTransfer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.refundFundsTransfer.post>[0]
            options?: Parameters<typeof client.refundFundsTransfer.post>[1]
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
    const mutationDefaults = getPostRefundFundsTransferMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRefundNotPaidOutTransfersMutationKey() {
  return ['refundNotPaidOutTransfers', '/refundNotPaidOutTransfers', 'POST'] as const
}

export function getPostRefundNotPaidOutTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.refundNotPaidOutTransfers.post>[0]
      options?: Parameters<typeof client.refundNotPaidOutTransfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRefundNotPaidOutTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.refundNotPaidOutTransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRefundNotPaidOutTransfers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.refundNotPaidOutTransfers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.refundNotPaidOutTransfers.post>[0]
            options?: Parameters<typeof client.refundNotPaidOutTransfers.post>[1]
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
    const mutationDefaults = getPostRefundNotPaidOutTransfersMutationOptions<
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

export function getPostSetupBeneficiaryMutationKey() {
  return ['setupBeneficiary', '/setupBeneficiary', 'POST'] as const
}

export function getPostSetupBeneficiaryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setupBeneficiary.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setupBeneficiary.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setupBeneficiary.post>[0]
      options?: Parameters<typeof client.setupBeneficiary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupBeneficiaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setupBeneficiary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetupBeneficiary<
  TError = Exclude<Awaited<ReturnType<typeof client.setupBeneficiary.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setupBeneficiary.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setupBeneficiary.post>[0]
            options?: Parameters<typeof client.setupBeneficiary.post>[1]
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
    const mutationDefaults = getPostSetupBeneficiaryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferFundsMutationKey() {
  return ['transferFunds', '/transferFunds', 'POST'] as const
}

export function getPostTransferFundsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transferFunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transferFunds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transferFunds.post>[0]
      options?: Parameters<typeof client.transferFunds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferFundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferFunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferFunds<
  TError = Exclude<Awaited<ReturnType<typeof client.transferFunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transferFunds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transferFunds.post>[0]
            options?: Parameters<typeof client.transferFunds.post>[1]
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
    const mutationDefaults = getPostTransferFundsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
