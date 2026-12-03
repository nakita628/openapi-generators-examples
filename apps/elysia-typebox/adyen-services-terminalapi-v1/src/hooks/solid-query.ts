import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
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
    const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLogoutMutationKey() {
  return ['logout', '/logout', 'POST'] as const
}

export function getPostLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logout.post>[0]
      options?: Parameters<typeof client.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.logout.post>[0]
            options?: Parameters<typeof client.logout.post>[1]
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
    const mutationDefaults = getPostLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEnableserviceMutationKey() {
  return ['enableservice', '/enableservice', 'POST'] as const
}

export function getPostEnableserviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enableservice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.enableservice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.enableservice.post>[0]
      options?: Parameters<typeof client.enableservice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnableserviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enableservice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEnableservice<
  TError = Exclude<Awaited<ReturnType<typeof client.enableservice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.enableservice.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.enableservice.post>[0]
            options?: Parameters<typeof client.enableservice.post>[1]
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
    const mutationDefaults = getPostEnableserviceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminMutationKey() {
  return ['admin', '/admin', 'POST'] as const
}

export function getPostAdminMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.post>[0]
      options?: Parameters<typeof client.admin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.post>[0]
            options?: Parameters<typeof client.admin.post>[1]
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
    const mutationDefaults = getPostAdminMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentMutationKey() {
  return ['payment', '/payment', 'POST'] as const
}

export function getPostPaymentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment.post>[0]
      options?: Parameters<typeof client.payment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPayment<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payment.post>[0]
            options?: Parameters<typeof client.payment.post>[1]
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
    const mutationDefaults = getPostPaymentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCardacquisitionMutationKey() {
  return ['cardacquisition', '/cardacquisition', 'POST'] as const
}

export function getPostCardacquisitionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cardacquisition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cardacquisition.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cardacquisition.post>[0]
      options?: Parameters<typeof client.cardacquisition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardacquisitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cardacquisition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCardacquisition<
  TError = Exclude<Awaited<ReturnType<typeof client.cardacquisition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cardacquisition.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cardacquisition.post>[0]
            options?: Parameters<typeof client.cardacquisition.post>[1]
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
    const mutationDefaults = getPostCardacquisitionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStoredvalueMutationKey() {
  return ['storedvalue', '/storedvalue', 'POST'] as const
}

export function getPostStoredvalueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.storedvalue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.storedvalue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.storedvalue.post>[0]
      options?: Parameters<typeof client.storedvalue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoredvalueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storedvalue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStoredvalue<
  TError = Exclude<Awaited<ReturnType<typeof client.storedvalue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.storedvalue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.storedvalue.post>[0]
            options?: Parameters<typeof client.storedvalue.post>[1]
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
    const mutationDefaults = getPostStoredvalueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReversalMutationKey() {
  return ['reversal', '/reversal', 'POST'] as const
}

export function getPostReversalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reversal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reversal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reversal.post>[0]
      options?: Parameters<typeof client.reversal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReversalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reversal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReversal<
  TError = Exclude<Awaited<ReturnType<typeof client.reversal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reversal.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reversal.post>[0]
            options?: Parameters<typeof client.reversal.post>[1]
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
    const mutationDefaults = getPostReversalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReconciliationMutationKey() {
  return ['reconciliation', '/reconciliation', 'POST'] as const
}

export function getPostReconciliationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reconciliation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reconciliation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reconciliation.post>[0]
      options?: Parameters<typeof client.reconciliation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReconciliationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reconciliation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReconciliation<
  TError = Exclude<Awaited<ReturnType<typeof client.reconciliation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reconciliation.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reconciliation.post>[0]
            options?: Parameters<typeof client.reconciliation.post>[1]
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
    const mutationDefaults = getPostReconciliationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGettotalsMutationKey() {
  return ['gettotals', '/gettotals', 'POST'] as const
}

export function getPostGettotalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gettotals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gettotals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gettotals.post>[0]
      options?: Parameters<typeof client.gettotals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGettotalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gettotals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGettotals<
  TError = Exclude<Awaited<ReturnType<typeof client.gettotals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.gettotals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.gettotals.post>[0]
            options?: Parameters<typeof client.gettotals.post>[1]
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
    const mutationDefaults = getPostGettotalsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBalanceinquiryMutationKey() {
  return ['balanceinquiry', '/balanceinquiry', 'POST'] as const
}

export function getPostBalanceinquiryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceinquiry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.balanceinquiry.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.balanceinquiry.post>[0]
      options?: Parameters<typeof client.balanceinquiry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceinquiryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.balanceinquiry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceinquiry<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceinquiry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.balanceinquiry.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.balanceinquiry.post>[0]
            options?: Parameters<typeof client.balanceinquiry.post>[1]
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
    const mutationDefaults = getPostBalanceinquiryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionstatusMutationKey() {
  return ['transactionstatus', '/transactionstatus', 'POST'] as const
}

export function getPostTransactionstatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionstatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactionstatus.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactionstatus.post>[0]
      options?: Parameters<typeof client.transactionstatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionstatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactionstatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionstatus<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionstatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionstatus.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactionstatus.post>[0]
            options?: Parameters<typeof client.transactionstatus.post>[1]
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
    const mutationDefaults = getPostTransactionstatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAbortMutationKey() {
  return ['abort', '/abort', 'POST'] as const
}

export function getPostAbortMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.abort.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.abort.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.abort.post>[0]
      options?: Parameters<typeof client.abort.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAbort<
  TError = Exclude<Awaited<ReturnType<typeof client.abort.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.abort.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.abort.post>[0]
            options?: Parameters<typeof client.abort.post>[1]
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
    const mutationDefaults = getPostAbortMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDiagnosisMutationKey() {
  return ['diagnosis', '/diagnosis', 'POST'] as const
}

export function getPostDiagnosisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.diagnosis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.diagnosis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.diagnosis.post>[0]
      options?: Parameters<typeof client.diagnosis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDiagnosisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.diagnosis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDiagnosis<
  TError = Exclude<Awaited<ReturnType<typeof client.diagnosis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.diagnosis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.diagnosis.post>[0]
            options?: Parameters<typeof client.diagnosis.post>[1]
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
    const mutationDefaults = getPostDiagnosisMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDisplayMutationKey() {
  return ['display', '/display', 'POST'] as const
}

export function getPostDisplayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.display.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.display.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.display.post>[0]
      options?: Parameters<typeof client.display.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.display.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisplay<
  TError = Exclude<Awaited<ReturnType<typeof client.display.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.display.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.display.post>[0]
            options?: Parameters<typeof client.display.post>[1]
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
    const mutationDefaults = getPostDisplayMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInputMutationKey() {
  return ['input', '/input', 'POST'] as const
}

export function getPostInputMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.input.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.input.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.input.post>[0]
      options?: Parameters<typeof client.input.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.input.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInput<
  TError = Exclude<Awaited<ReturnType<typeof client.input.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.input.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.input.post>[0]
            options?: Parameters<typeof client.input.post>[1]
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
    const mutationDefaults = getPostInputMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPrintMutationKey() {
  return ['print', '/print', 'POST'] as const
}

export function getPostPrintMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.print.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.print.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.print.post>[0]
      options?: Parameters<typeof client.print.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.print.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPrint<
  TError = Exclude<Awaited<ReturnType<typeof client.print.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.print.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.print.post>[0]
            options?: Parameters<typeof client.print.post>[1]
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
    const mutationDefaults = getPostPrintMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
