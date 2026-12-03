import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAbortKey() {
  return ['abort'] as const
}

export function getAdminKey() {
  return ['admin'] as const
}

export function getBalanceinquiryKey() {
  return ['balanceinquiry'] as const
}

export function getCardacquisitionKey() {
  return ['cardacquisition'] as const
}

export function getDiagnosisKey() {
  return ['diagnosis'] as const
}

export function getDisplayKey() {
  return ['display'] as const
}

export function getEnableserviceKey() {
  return ['enableservice'] as const
}

export function getGettotalsKey() {
  return ['gettotals'] as const
}

export function getInputKey() {
  return ['input'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getPaymentKey() {
  return ['payment'] as const
}

export function getPrintKey() {
  return ['print'] as const
}

export function getReconciliationKey() {
  return ['reconciliation'] as const
}

export function getReversalKey() {
  return ['reversal'] as const
}

export function getStoredvalueKey() {
  return ['storedvalue'] as const
}

export function getTransactionstatusKey() {
  return ['transactionstatus'] as const
}

export function getPostLoginKey() {
  return ['login', '/login', 'POST'] as const
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.login.post>[0]
        options?: Parameters<typeof client.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLogoutKey() {
  return ['logout', '/logout', 'POST'] as const
}

export function usePostLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.logout.post>[0]
      options?: Parameters<typeof client.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.logout.post>[0]
        options?: Parameters<typeof client.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.logout.post>[0]
            options?: Parameters<typeof client.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEnableserviceKey() {
  return ['enableservice', '/enableservice', 'POST'] as const
}

export function usePostEnableservice<
  TError = Exclude<Awaited<ReturnType<typeof client.enableservice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.enableservice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enableservice.post>[0]
      options?: Parameters<typeof client.enableservice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnableserviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.enableservice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enableservice.post>[0]
        options?: Parameters<typeof client.enableservice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enableservice.post>[0]
            options?: Parameters<typeof client.enableservice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enableservice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminKey() {
  return ['admin', '/admin', 'POST'] as const
}

export function usePostAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.post>[0]
      options?: Parameters<typeof client.admin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.post>[0]
        options?: Parameters<typeof client.admin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.post>[0]
            options?: Parameters<typeof client.admin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentKey() {
  return ['payment', '/payment', 'POST'] as const
}

export function usePostPayment<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment.post>[0]
      options?: Parameters<typeof client.payment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment.post>[0]
        options?: Parameters<typeof client.payment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment.post>[0]
            options?: Parameters<typeof client.payment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCardacquisitionKey() {
  return ['cardacquisition', '/cardacquisition', 'POST'] as const
}

export function usePostCardacquisition<
  TError = Exclude<Awaited<ReturnType<typeof client.cardacquisition.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cardacquisition.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cardacquisition.post>[0]
      options?: Parameters<typeof client.cardacquisition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardacquisitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cardacquisition.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cardacquisition.post>[0]
        options?: Parameters<typeof client.cardacquisition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cardacquisition.post>[0]
            options?: Parameters<typeof client.cardacquisition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cardacquisition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoredvalueKey() {
  return ['storedvalue', '/storedvalue', 'POST'] as const
}

export function usePostStoredvalue<
  TError = Exclude<Awaited<ReturnType<typeof client.storedvalue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.storedvalue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.storedvalue.post>[0]
      options?: Parameters<typeof client.storedvalue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoredvalueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.storedvalue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.storedvalue.post>[0]
        options?: Parameters<typeof client.storedvalue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.storedvalue.post>[0]
            options?: Parameters<typeof client.storedvalue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.storedvalue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReversalKey() {
  return ['reversal', '/reversal', 'POST'] as const
}

export function usePostReversal<
  TError = Exclude<Awaited<ReturnType<typeof client.reversal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reversal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reversal.post>[0]
      options?: Parameters<typeof client.reversal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReversalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reversal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reversal.post>[0]
        options?: Parameters<typeof client.reversal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reversal.post>[0]
            options?: Parameters<typeof client.reversal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reversal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReconciliationKey() {
  return ['reconciliation', '/reconciliation', 'POST'] as const
}

export function usePostReconciliation<
  TError = Exclude<Awaited<ReturnType<typeof client.reconciliation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reconciliation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reconciliation.post>[0]
      options?: Parameters<typeof client.reconciliation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReconciliationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reconciliation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reconciliation.post>[0]
        options?: Parameters<typeof client.reconciliation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reconciliation.post>[0]
            options?: Parameters<typeof client.reconciliation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reconciliation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGettotalsKey() {
  return ['gettotals', '/gettotals', 'POST'] as const
}

export function usePostGettotals<
  TError = Exclude<Awaited<ReturnType<typeof client.gettotals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gettotals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gettotals.post>[0]
      options?: Parameters<typeof client.gettotals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGettotalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.gettotals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gettotals.post>[0]
        options?: Parameters<typeof client.gettotals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gettotals.post>[0]
            options?: Parameters<typeof client.gettotals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gettotals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBalanceinquiryKey() {
  return ['balanceinquiry', '/balanceinquiry', 'POST'] as const
}

export function usePostBalanceinquiry<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceinquiry.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.balanceinquiry.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.balanceinquiry.post>[0]
      options?: Parameters<typeof client.balanceinquiry.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceinquiryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.balanceinquiry.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.balanceinquiry.post>[0]
        options?: Parameters<typeof client.balanceinquiry.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.balanceinquiry.post>[0]
            options?: Parameters<typeof client.balanceinquiry.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.balanceinquiry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionstatusKey() {
  return ['transactionstatus', '/transactionstatus', 'POST'] as const
}

export function usePostTransactionstatus<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionstatus.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactionstatus.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactionstatus.post>[0]
      options?: Parameters<typeof client.transactionstatus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionstatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transactionstatus.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactionstatus.post>[0]
        options?: Parameters<typeof client.transactionstatus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactionstatus.post>[0]
            options?: Parameters<typeof client.transactionstatus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactionstatus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAbortKey() {
  return ['abort', '/abort', 'POST'] as const
}

export function usePostAbort<
  TError = Exclude<Awaited<ReturnType<typeof client.abort.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.abort.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.abort.post>[0]
      options?: Parameters<typeof client.abort.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.abort.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.abort.post>[0]
        options?: Parameters<typeof client.abort.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.abort.post>[0]
            options?: Parameters<typeof client.abort.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.abort.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDiagnosisKey() {
  return ['diagnosis', '/diagnosis', 'POST'] as const
}

export function usePostDiagnosis<
  TError = Exclude<Awaited<ReturnType<typeof client.diagnosis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.diagnosis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.diagnosis.post>[0]
      options?: Parameters<typeof client.diagnosis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDiagnosisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.diagnosis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.diagnosis.post>[0]
        options?: Parameters<typeof client.diagnosis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.diagnosis.post>[0]
            options?: Parameters<typeof client.diagnosis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.diagnosis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDisplayKey() {
  return ['display', '/display', 'POST'] as const
}

export function usePostDisplay<
  TError = Exclude<Awaited<ReturnType<typeof client.display.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.display.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.display.post>[0]
      options?: Parameters<typeof client.display.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.display.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.display.post>[0]
        options?: Parameters<typeof client.display.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.display.post>[0]
            options?: Parameters<typeof client.display.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.display.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInputKey() {
  return ['input', '/input', 'POST'] as const
}

export function usePostInput<
  TError = Exclude<Awaited<ReturnType<typeof client.input.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.input.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.input.post>[0]
      options?: Parameters<typeof client.input.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.input.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.input.post>[0]
        options?: Parameters<typeof client.input.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.input.post>[0]
            options?: Parameters<typeof client.input.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.input.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPrintKey() {
  return ['print', '/print', 'POST'] as const
}

export function usePostPrint<
  TError = Exclude<Awaited<ReturnType<typeof client.print.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.print.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.print.post>[0]
      options?: Parameters<typeof client.print.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.print.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.print.post>[0]
        options?: Parameters<typeof client.print.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.print.post>[0]
            options?: Parameters<typeof client.print.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.print.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
