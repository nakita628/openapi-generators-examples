import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getApplicationKey() {
  return ['application'] as const
}

export function getAssetReportKey() {
  return ['asset_report'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getBankTransferKey() {
  return ['bank_transfer'] as const
}

export function getBetaKey() {
  return ['beta'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getCreditKey() {
  return ['credit'] as const
}

export function getDashboardUserKey() {
  return ['dashboard_user'] as const
}

export function getDepositSwitchKey() {
  return ['deposit_switch'] as const
}

export function getEmployersKey() {
  return ['employers'] as const
}

export function getEmploymentKey() {
  return ['employment'] as const
}

export function getFdxKey() {
  return ['fdx'] as const
}

export function getIdentityKey() {
  return ['identity'] as const
}

export function getIdentityVerificationKey() {
  return ['identity_verification'] as const
}

export function getIncomeKey() {
  return ['income'] as const
}

export function getInstitutionsKey() {
  return ['institutions'] as const
}

export function getInvestmentsKey() {
  return ['investments'] as const
}

export function getItemKey() {
  return ['item'] as const
}

export function getLiabilitiesKey() {
  return ['liabilities'] as const
}

export function getLinkKey() {
  return ['link'] as const
}

export function getLinkDeliveryKey() {
  return ['link_delivery'] as const
}

export function getPartnerKey() {
  return ['partner'] as const
}

export function getPaymentInitiationKey() {
  return ['payment_initiation'] as const
}

export function getPaymentProfileKey() {
  return ['payment_profile'] as const
}

export function getProcessorKey() {
  return ['processor'] as const
}

export function getSandboxKey() {
  return ['sandbox'] as const
}

export function getSignalKey() {
  return ['signal'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getTransferKey() {
  return ['transfer'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getWalletKey() {
  return ['wallet'] as const
}

export function getWatchlistScreeningKey() {
  return ['watchlist_screening'] as const
}

export function getWebhookVerificationKeyKey() {
  return ['webhook_verification_key'] as const
}

export function getPostAccountsBalanceGetMutationKey() {
  return ['accounts', '/accounts/balance/get', 'POST'] as const
}

export function getPostAccountsBalanceGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.balance.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.balance.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.balance.get.post>[0]
      options?: Parameters<typeof client.accounts.balance.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsBalanceGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.balance.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsBalanceGet<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.balance.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.balance.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.balance.get.post>[0]
            options?: Parameters<typeof client.accounts.balance.get.post>[1]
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
    const mutationDefaults = getPostAccountsBalanceGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountsGetMutationKey() {
  return ['accounts', '/accounts/get', 'POST'] as const
}

export function getPostAccountsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.get.post>[0]
      options?: Parameters<typeof client.accounts.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.get.post>[0]
            options?: Parameters<typeof client.accounts.get.post>[1]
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
    const mutationDefaults = getPostAccountsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApplicationGetMutationKey() {
  return ['application', '/application/get', 'POST'] as const
}

export function getPostApplicationGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.application.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.application.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.application.get.post>[0]
      options?: Parameters<typeof client.application.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.application.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApplicationGet<
  TError = Exclude<Awaited<ReturnType<typeof client.application.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.application.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.application.get.post>[0]
            options?: Parameters<typeof client.application.get.post>[1]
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
    const mutationDefaults = getPostApplicationGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetReportAuditCopyCreateMutationKey() {
  return ['asset_report', '/asset_report/audit_copy/create', 'POST'] as const
}

export function getPostAssetReportAuditCopyCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.audit_copy.create.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportAuditCopyCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.audit_copy.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportAuditCopyCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.audit_copy.create.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.create.post>[1]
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
    const mutationDefaults = getPostAssetReportAuditCopyCreateMutationOptions<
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

export function getPostAssetReportAuditCopyGetMutationKey() {
  return ['asset_report', '/asset_report/audit_copy/get', 'POST'] as const
}

export function getPostAssetReportAuditCopyGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.audit_copy.get.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportAuditCopyGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.audit_copy.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportAuditCopyGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.audit_copy.get.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.get.post>[1]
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
    const mutationDefaults = getPostAssetReportAuditCopyGetMutationOptions<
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

export function getPostAssetReportAuditCopyRemoveMutationKey() {
  return ['asset_report', '/asset_report/audit_copy/remove', 'POST'] as const
}

export function getPostAssetReportAuditCopyRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.audit_copy.remove.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportAuditCopyRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.audit_copy.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportAuditCopyRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.audit_copy.remove.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.remove.post>[1]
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
    const mutationDefaults = getPostAssetReportAuditCopyRemoveMutationOptions<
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

export function getPostAssetReportCreateMutationKey() {
  return ['asset_report', '/asset_report/create', 'POST'] as const
}

export function getPostAssetReportCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asset_report.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.create.post>[0]
      options?: Parameters<typeof client.asset_report.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.create.post>[0]
            options?: Parameters<typeof client.asset_report.create.post>[1]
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
    const mutationDefaults = getPostAssetReportCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetReportFilterMutationKey() {
  return ['asset_report', '/asset_report/filter', 'POST'] as const
}

export function getPostAssetReportFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asset_report.filter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.filter.post>[0]
      options?: Parameters<typeof client.asset_report.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.filter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.filter.post>[0]
            options?: Parameters<typeof client.asset_report.filter.post>[1]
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
    const mutationDefaults = getPostAssetReportFilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetReportGetMutationKey() {
  return ['asset_report', '/asset_report/get', 'POST'] as const
}

export function getPostAssetReportGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asset_report.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.get.post>[0]
      options?: Parameters<typeof client.asset_report.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportGet<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.get.post>[0]
            options?: Parameters<typeof client.asset_report.get.post>[1]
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
    const mutationDefaults = getPostAssetReportGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetReportPdfGetMutationKey() {
  return ['asset_report', '/asset_report/pdf/get', 'POST'] as const
}

export function getPostAssetReportPdfGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.pdf.get.post>[0]
      options?: Parameters<typeof client.asset_report.pdf.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportPdfGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.pdf.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportPdfGet<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.pdf.get.post>[0]
            options?: Parameters<typeof client.asset_report.pdf.get.post>[1]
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
    const mutationDefaults = getPostAssetReportPdfGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetReportRefreshMutationKey() {
  return ['asset_report', '/asset_report/refresh', 'POST'] as const
}

export function getPostAssetReportRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asset_report.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.refresh.post>[0]
      options?: Parameters<typeof client.asset_report.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.refresh.post>[0]
            options?: Parameters<typeof client.asset_report.refresh.post>[1]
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
    const mutationDefaults = getPostAssetReportRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetReportRemoveMutationKey() {
  return ['asset_report', '/asset_report/remove', 'POST'] as const
}

export function getPostAssetReportRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asset_report.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asset_report.remove.post>[0]
      options?: Parameters<typeof client.asset_report.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetReportRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asset_report.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetReportRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.asset_report.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.asset_report.remove.post>[0]
            options?: Parameters<typeof client.asset_report.remove.post>[1]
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
    const mutationDefaults = getPostAssetReportRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthGetMutationKey() {
  return ['auth', '/auth/get', 'POST'] as const
}

export function getPostAuthGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.get.post>[0]
      options?: Parameters<typeof client.auth.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthGet<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.get.post>[0]
            options?: Parameters<typeof client.auth.get.post>[1]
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
    const mutationDefaults = getPostAuthGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferBalanceGetMutationKey() {
  return ['bank_transfer', '/bank_transfer/balance/get', 'POST'] as const
}

export function getPostBankTransferBalanceGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.balance.get.post>[0]
      options?: Parameters<typeof client.bank_transfer.balance.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferBalanceGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.balance.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferBalanceGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.balance.get.post>[0]
            options?: Parameters<typeof client.bank_transfer.balance.get.post>[1]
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
    const mutationDefaults = getPostBankTransferBalanceGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferCancelMutationKey() {
  return ['bank_transfer', '/bank_transfer/cancel', 'POST'] as const
}

export function getPostBankTransferCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.cancel.post>[0]
      options?: Parameters<typeof client.bank_transfer.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.cancel.post>[0]
            options?: Parameters<typeof client.bank_transfer.cancel.post>[1]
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
    const mutationDefaults = getPostBankTransferCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferCreateMutationKey() {
  return ['bank_transfer', '/bank_transfer/create', 'POST'] as const
}

export function getPostBankTransferCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.create.post>[0]
      options?: Parameters<typeof client.bank_transfer.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.create.post>[0]
            options?: Parameters<typeof client.bank_transfer.create.post>[1]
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
    const mutationDefaults = getPostBankTransferCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferEventListMutationKey() {
  return ['bank_transfer', '/bank_transfer/event/list', 'POST'] as const
}

export function getPostBankTransferEventListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.event.list.post>[0]
      options?: Parameters<typeof client.bank_transfer.event.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferEventListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.event.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferEventList<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.event.list.post>[0]
            options?: Parameters<typeof client.bank_transfer.event.list.post>[1]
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
    const mutationDefaults = getPostBankTransferEventListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferEventSyncMutationKey() {
  return ['bank_transfer', '/bank_transfer/event/sync', 'POST'] as const
}

export function getPostBankTransferEventSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.event.sync.post>[0]
      options?: Parameters<typeof client.bank_transfer.event.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferEventSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.event.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferEventSync<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.event.sync.post>[0]
            options?: Parameters<typeof client.bank_transfer.event.sync.post>[1]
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
    const mutationDefaults = getPostBankTransferEventSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferGetMutationKey() {
  return ['bank_transfer', '/bank_transfer/get', 'POST'] as const
}

export function getPostBankTransferGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.get.post>[0]
      options?: Parameters<typeof client.bank_transfer.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferGet<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.get.post>[0]
            options?: Parameters<typeof client.bank_transfer.get.post>[1]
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
    const mutationDefaults = getPostBankTransferGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferListMutationKey() {
  return ['bank_transfer', '/bank_transfer/list', 'POST'] as const
}

export function getPostBankTransferListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.list.post>[0]
      options?: Parameters<typeof client.bank_transfer.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferList<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.list.post>[0]
            options?: Parameters<typeof client.bank_transfer.list.post>[1]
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
    const mutationDefaults = getPostBankTransferListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferMigrateAccountMutationKey() {
  return ['bank_transfer', '/bank_transfer/migrate_account', 'POST'] as const
}

export function getPostBankTransferMigrateAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.migrate_account.post>[0]
      options?: Parameters<typeof client.bank_transfer.migrate_account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferMigrateAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.migrate_account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferMigrateAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.migrate_account.post>[0]
            options?: Parameters<typeof client.bank_transfer.migrate_account.post>[1]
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
    const mutationDefaults = getPostBankTransferMigrateAccountMutationOptions<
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

export function getPostBankTransferSweepGetMutationKey() {
  return ['bank_transfer', '/bank_transfer/sweep/get', 'POST'] as const
}

export function getPostBankTransferSweepGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.sweep.get.post>[0]
      options?: Parameters<typeof client.bank_transfer.sweep.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferSweepGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.sweep.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferSweepGet<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.sweep.get.post>[0]
            options?: Parameters<typeof client.bank_transfer.sweep.get.post>[1]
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
    const mutationDefaults = getPostBankTransferSweepGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankTransferSweepListMutationKey() {
  return ['bank_transfer', '/bank_transfer/sweep/list', 'POST'] as const
}

export function getPostBankTransferSweepListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bank_transfer.sweep.list.post>[0]
      options?: Parameters<typeof client.bank_transfer.sweep.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransferSweepListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_transfer.sweep.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankTransferSweepList<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bank_transfer.sweep.list.post>[0]
            options?: Parameters<typeof client.bank_transfer.sweep.list.post>[1]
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
    const mutationDefaults = getPostBankTransferSweepListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBetaCreditV1BankEmploymentGetMutationKey() {
  return ['beta', '/beta/credit/v1/bank_employment/get', 'POST'] as const
}

export function getPostBetaCreditV1BankEmploymentGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[0]
      options?: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetaCreditV1BankEmploymentGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta.credit.v1.bank_employment.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBetaCreditV1BankEmploymentGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[0]
            options?: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[1]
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
    const mutationDefaults = getPostBetaCreditV1BankEmploymentGetMutationOptions<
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

export function getPostBetaTransactionsRulesV1CreateMutationKey() {
  return ['beta', '/beta/transactions/rules/v1/create', 'POST'] as const
}

export function getPostBetaTransactionsRulesV1CreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.beta.transactions.rules.v1.create.post>[0]
      options?: Parameters<typeof client.beta.transactions.rules.v1.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetaTransactionsRulesV1CreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta.transactions.rules.v1.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBetaTransactionsRulesV1Create<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.beta.transactions.rules.v1.create.post>[0]
            options?: Parameters<typeof client.beta.transactions.rules.v1.create.post>[1]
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
    const mutationDefaults = getPostBetaTransactionsRulesV1CreateMutationOptions<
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

export function getPostBetaTransactionsRulesV1ListMutationKey() {
  return ['beta', '/beta/transactions/rules/v1/list', 'POST'] as const
}

export function getPostBetaTransactionsRulesV1ListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.beta.transactions.rules.v1.list.post>[0]
      options?: Parameters<typeof client.beta.transactions.rules.v1.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetaTransactionsRulesV1ListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta.transactions.rules.v1.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBetaTransactionsRulesV1List<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.beta.transactions.rules.v1.list.post>[0]
            options?: Parameters<typeof client.beta.transactions.rules.v1.list.post>[1]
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
    const mutationDefaults = getPostBetaTransactionsRulesV1ListMutationOptions<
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

export function getPostBetaTransactionsRulesV1RemoveMutationKey() {
  return ['beta', '/beta/transactions/rules/v1/remove', 'POST'] as const
}

export function getPostBetaTransactionsRulesV1RemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[0]
      options?: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetaTransactionsRulesV1RemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta.transactions.rules.v1.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBetaTransactionsRulesV1Remove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[0]
            options?: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[1]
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
    const mutationDefaults = getPostBetaTransactionsRulesV1RemoveMutationOptions<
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

export function getPostBetaTransactionsV1EnhanceMutationKey() {
  return ['beta', '/beta/transactions/v1/enhance', 'POST'] as const
}

export function getPostBetaTransactionsV1EnhanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.v1.enhance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.v1.enhance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.beta.transactions.v1.enhance.post>[0]
      options?: Parameters<typeof client.beta.transactions.v1.enhance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetaTransactionsV1EnhanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta.transactions.v1.enhance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBetaTransactionsV1Enhance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.v1.enhance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.beta.transactions.v1.enhance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.beta.transactions.v1.enhance.post>[0]
            options?: Parameters<typeof client.beta.transactions.v1.enhance.post>[1]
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
    const mutationDefaults = getPostBetaTransactionsV1EnhanceMutationOptions<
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

export function getPostCategoriesGetMutationKey() {
  return ['categories', '/categories/get', 'POST'] as const
}

export function getPostCategoriesGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.categories.get.post>[0]
      options?: Parameters<typeof client.categories.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCategoriesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.categories.get.post>[0]
            options?: Parameters<typeof client.categories.get.post>[1]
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
    const mutationDefaults = getPostCategoriesGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditAssetReportFreddieMacGetMutationKey() {
  return ['credit', '/credit/asset_report/freddie_mac/get', 'POST'] as const
}

export function getPostCreditAssetReportFreddieMacGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[0]
      options?: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditAssetReportFreddieMacGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.asset_report.freddie_mac.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditAssetReportFreddieMacGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[0]
            options?: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[1]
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
    const mutationDefaults = getPostCreditAssetReportFreddieMacGetMutationOptions<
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

export function getPostCreditAuditCopyTokenCreateMutationKey() {
  return ['credit', '/credit/audit_copy_token/create', 'POST'] as const
}

export function getPostCreditAuditCopyTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.audit_copy_token.create.post>[0]
      options?: Parameters<typeof client.credit.audit_copy_token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditAuditCopyTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.audit_copy_token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditAuditCopyTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.audit_copy_token.create.post>[0]
            options?: Parameters<typeof client.credit.audit_copy_token.create.post>[1]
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
    const mutationDefaults = getPostCreditAuditCopyTokenCreateMutationOptions<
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

export function getPostCreditAuditCopyTokenRemoveMutationKey() {
  return ['credit', '/credit/audit_copy_token/remove', 'POST'] as const
}

export function getPostCreditAuditCopyTokenRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.audit_copy_token.remove.post>[0]
      options?: Parameters<typeof client.credit.audit_copy_token.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditAuditCopyTokenRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.audit_copy_token.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditAuditCopyTokenRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.audit_copy_token.remove.post>[0]
            options?: Parameters<typeof client.credit.audit_copy_token.remove.post>[1]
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
    const mutationDefaults = getPostCreditAuditCopyTokenRemoveMutationOptions<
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

export function getPostCreditAuditCopyTokenUpdateMutationKey() {
  return ['credit', '/credit/audit_copy_token/update', 'POST'] as const
}

export function getPostCreditAuditCopyTokenUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.audit_copy_token.update.post>[0]
      options?: Parameters<typeof client.credit.audit_copy_token.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditAuditCopyTokenUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.audit_copy_token.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditAuditCopyTokenUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.audit_copy_token.update.post>[0]
            options?: Parameters<typeof client.credit.audit_copy_token.update.post>[1]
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
    const mutationDefaults = getPostCreditAuditCopyTokenUpdateMutationOptions<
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

export function getPostCreditBankIncomeGetMutationKey() {
  return ['credit', '/credit/bank_income/get', 'POST'] as const
}

export function getPostCreditBankIncomeGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.bank_income.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.bank_income.get.post>[0]
      options?: Parameters<typeof client.credit.bank_income.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditBankIncomeGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.bank_income.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditBankIncomeGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.bank_income.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.bank_income.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.bank_income.get.post>[0]
            options?: Parameters<typeof client.credit.bank_income.get.post>[1]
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
    const mutationDefaults = getPostCreditBankIncomeGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditBankIncomePdfGetMutationKey() {
  return ['credit', '/credit/bank_income/pdf/get', 'POST'] as const
}

export function getPostCreditBankIncomePdfGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.bank_income.pdf.get.post>[0]
      options?: Parameters<typeof client.credit.bank_income.pdf.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditBankIncomePdfGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.bank_income.pdf.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditBankIncomePdfGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.bank_income.pdf.get.post>[0]
            options?: Parameters<typeof client.credit.bank_income.pdf.get.post>[1]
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
    const mutationDefaults = getPostCreditBankIncomePdfGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditBankIncomeRefreshMutationKey() {
  return ['credit', '/credit/bank_income/refresh', 'POST'] as const
}

export function getPostCreditBankIncomeRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.bank_income.refresh.post>[0]
      options?: Parameters<typeof client.credit.bank_income.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditBankIncomeRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.bank_income.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditBankIncomeRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.bank_income.refresh.post>[0]
            options?: Parameters<typeof client.credit.bank_income.refresh.post>[1]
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
    const mutationDefaults = getPostCreditBankIncomeRefreshMutationOptions<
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

export function getPostCreditEmploymentGetMutationKey() {
  return ['credit', '/credit/employment/get', 'POST'] as const
}

export function getPostCreditEmploymentGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.employment.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit.employment.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit.employment.get.post>[0]
      options?: Parameters<typeof client.credit.employment.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditEmploymentGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.employment.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditEmploymentGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.employment.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.employment.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.employment.get.post>[0]
            options?: Parameters<typeof client.credit.employment.get.post>[1]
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
    const mutationDefaults = getPostCreditEmploymentGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditFreddieMacReportsGetMutationKey() {
  return ['credit', '/credit/freddie_mac/reports/get', 'POST'] as const
}

export function getPostCreditFreddieMacReportsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.freddie_mac.reports.get.post>[0]
      options?: Parameters<typeof client.credit.freddie_mac.reports.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditFreddieMacReportsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.freddie_mac.reports.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditFreddieMacReportsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.freddie_mac.reports.get.post>[0]
            options?: Parameters<typeof client.credit.freddie_mac.reports.get.post>[1]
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
    const mutationDefaults = getPostCreditFreddieMacReportsGetMutationOptions<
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

export function getPostCreditPayrollIncomeGetMutationKey() {
  return ['credit', '/credit/payroll_income/get', 'POST'] as const
}

export function getPostCreditPayrollIncomeGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.payroll_income.get.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditPayrollIncomeGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.payroll_income.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditPayrollIncomeGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.payroll_income.get.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.get.post>[1]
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
    const mutationDefaults = getPostCreditPayrollIncomeGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditPayrollIncomePrecheckMutationKey() {
  return ['credit', '/credit/payroll_income/precheck', 'POST'] as const
}

export function getPostCreditPayrollIncomePrecheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.payroll_income.precheck.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.precheck.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditPayrollIncomePrecheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.payroll_income.precheck.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditPayrollIncomePrecheck<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.payroll_income.precheck.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.precheck.post>[1]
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
    const mutationDefaults = getPostCreditPayrollIncomePrecheckMutationOptions<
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

export function getPostCreditPayrollIncomeRefreshMutationKey() {
  return ['credit', '/credit/payroll_income/refresh', 'POST'] as const
}

export function getPostCreditPayrollIncomeRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credit.payroll_income.refresh.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditPayrollIncomeRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.payroll_income.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditPayrollIncomeRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.payroll_income.refresh.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.refresh.post>[1]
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
    const mutationDefaults = getPostCreditPayrollIncomeRefreshMutationOptions<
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

export function getPostCreditRelayCreateMutationKey() {
  return ['credit', '/credit/relay/create', 'POST'] as const
}

export function getPostCreditRelayCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit.relay.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit.relay.create.post>[0]
      options?: Parameters<typeof client.credit.relay.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditRelayCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.relay.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditRelayCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.relay.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.relay.create.post>[0]
            options?: Parameters<typeof client.credit.relay.create.post>[1]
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
    const mutationDefaults = getPostCreditRelayCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditRelayGetMutationKey() {
  return ['credit', '/credit/relay/get', 'POST'] as const
}

export function getPostCreditRelayGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit.relay.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit.relay.get.post>[0]
      options?: Parameters<typeof client.credit.relay.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditRelayGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.relay.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditRelayGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.relay.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.relay.get.post>[0]
            options?: Parameters<typeof client.credit.relay.get.post>[1]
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
    const mutationDefaults = getPostCreditRelayGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditRelayRefreshMutationKey() {
  return ['credit', '/credit/relay/refresh', 'POST'] as const
}

export function getPostCreditRelayRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit.relay.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit.relay.refresh.post>[0]
      options?: Parameters<typeof client.credit.relay.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditRelayRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.relay.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditRelayRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.relay.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.relay.refresh.post>[0]
            options?: Parameters<typeof client.credit.relay.refresh.post>[1]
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
    const mutationDefaults = getPostCreditRelayRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditRelayRemoveMutationKey() {
  return ['credit', '/credit/relay/remove', 'POST'] as const
}

export function getPostCreditRelayRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit.relay.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit.relay.remove.post>[0]
      options?: Parameters<typeof client.credit.relay.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditRelayRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.relay.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditRelayRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.relay.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.relay.remove.post>[0]
            options?: Parameters<typeof client.credit.relay.remove.post>[1]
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
    const mutationDefaults = getPostCreditRelayRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreditSessionsGetMutationKey() {
  return ['credit', '/credit/sessions/get', 'POST'] as const
}

export function getPostCreditSessionsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.sessions.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit.sessions.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit.sessions.get.post>[0]
      options?: Parameters<typeof client.credit.sessions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditSessionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit.sessions.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreditSessionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.sessions.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credit.sessions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credit.sessions.get.post>[0]
            options?: Parameters<typeof client.credit.sessions.get.post>[1]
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
    const mutationDefaults = getPostCreditSessionsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDashboardUserGetMutationKey() {
  return ['dashboard_user', '/dashboard_user/get', 'POST'] as const
}

export function getPostDashboardUserGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard_user.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard_user.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboard_user.get.post>[0]
      options?: Parameters<typeof client.dashboard_user.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardUserGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard_user.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDashboardUserGet<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard_user.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dashboard_user.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dashboard_user.get.post>[0]
            options?: Parameters<typeof client.dashboard_user.get.post>[1]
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
    const mutationDefaults = getPostDashboardUserGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDashboardUserListMutationKey() {
  return ['dashboard_user', '/dashboard_user/list', 'POST'] as const
}

export function getPostDashboardUserListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard_user.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard_user.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboard_user.list.post>[0]
      options?: Parameters<typeof client.dashboard_user.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardUserListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard_user.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDashboardUserList<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard_user.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dashboard_user.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dashboard_user.list.post>[0]
            options?: Parameters<typeof client.dashboard_user.list.post>[1]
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
    const mutationDefaults = getPostDashboardUserListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDepositSwitchAltCreateMutationKey() {
  return ['deposit_switch', '/deposit_switch/alt/create', 'POST'] as const
}

export function getPostDepositSwitchAltCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deposit_switch.alt.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deposit_switch.alt.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deposit_switch.alt.create.post>[0]
      options?: Parameters<typeof client.deposit_switch.alt.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDepositSwitchAltCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deposit_switch.alt.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDepositSwitchAltCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deposit_switch.alt.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deposit_switch.alt.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deposit_switch.alt.create.post>[0]
            options?: Parameters<typeof client.deposit_switch.alt.create.post>[1]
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
    const mutationDefaults = getPostDepositSwitchAltCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDepositSwitchCreateMutationKey() {
  return ['deposit_switch', '/deposit_switch/create', 'POST'] as const
}

export function getPostDepositSwitchCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deposit_switch.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deposit_switch.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deposit_switch.create.post>[0]
      options?: Parameters<typeof client.deposit_switch.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDepositSwitchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deposit_switch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDepositSwitchCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.deposit_switch.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deposit_switch.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deposit_switch.create.post>[0]
            options?: Parameters<typeof client.deposit_switch.create.post>[1]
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
    const mutationDefaults = getPostDepositSwitchCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDepositSwitchGetMutationKey() {
  return ['deposit_switch', '/deposit_switch/get', 'POST'] as const
}

export function getPostDepositSwitchGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deposit_switch.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deposit_switch.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deposit_switch.get.post>[0]
      options?: Parameters<typeof client.deposit_switch.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDepositSwitchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deposit_switch.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDepositSwitchGet<
  TError = Exclude<Awaited<ReturnType<typeof client.deposit_switch.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deposit_switch.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deposit_switch.get.post>[0]
            options?: Parameters<typeof client.deposit_switch.get.post>[1]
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
    const mutationDefaults = getPostDepositSwitchGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDepositSwitchTokenCreateMutationKey() {
  return ['deposit_switch', '/deposit_switch/token/create', 'POST'] as const
}

export function getPostDepositSwitchTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deposit_switch.token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deposit_switch.token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deposit_switch.token.create.post>[0]
      options?: Parameters<typeof client.deposit_switch.token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDepositSwitchTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deposit_switch.token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDepositSwitchTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deposit_switch.token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deposit_switch.token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deposit_switch.token.create.post>[0]
            options?: Parameters<typeof client.deposit_switch.token.create.post>[1]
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
    const mutationDefaults = getPostDepositSwitchTokenCreateMutationOptions<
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

export function getPostEmployersSearchMutationKey() {
  return ['employers', '/employers/search', 'POST'] as const
}

export function getPostEmployersSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.employers.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.employers.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.employers.search.post>[0]
      options?: Parameters<typeof client.employers.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployersSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.employers.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmployersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.employers.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.employers.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.employers.search.post>[0]
            options?: Parameters<typeof client.employers.search.post>[1]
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
    const mutationDefaults = getPostEmployersSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEmploymentVerificationGetMutationKey() {
  return ['employment', '/employment/verification/get', 'POST'] as const
}

export function getPostEmploymentVerificationGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.employment.verification.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.employment.verification.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.employment.verification.get.post>[0]
      options?: Parameters<typeof client.employment.verification.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmploymentVerificationGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.employment.verification.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmploymentVerificationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.employment.verification.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.employment.verification.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.employment.verification.get.post>[0]
            options?: Parameters<typeof client.employment.verification.get.post>[1]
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
    const mutationDefaults = getPostEmploymentVerificationGetMutationOptions<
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

export function getPostFdxNotificationsMutationKey() {
  return ['fdx', '/fdx/notifications', 'POST'] as const
}

export function getPostFdxNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fdx.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fdx.notifications.post>[0]
      options?: Parameters<typeof client.fdx.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFdxNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fdx.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFdxNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fdx.notifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fdx.notifications.post>[0]
            options?: Parameters<typeof client.fdx.notifications.post>[1]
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
    const mutationDefaults = getPostFdxNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdentityGetMutationKey() {
  return ['identity', '/identity/get', 'POST'] as const
}

export function getPostIdentityGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.identity.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.identity.get.post>[0]
      options?: Parameters<typeof client.identity.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityGet<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.identity.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.identity.get.post>[0]
            options?: Parameters<typeof client.identity.get.post>[1]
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
    const mutationDefaults = getPostIdentityGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdentityMatchMutationKey() {
  return ['identity', '/identity/match', 'POST'] as const
}

export function getPostIdentityMatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.match.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.identity.match.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.identity.match.post>[0]
      options?: Parameters<typeof client.identity.match.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity.match.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityMatch<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.match.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.identity.match.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.identity.match.post>[0]
            options?: Parameters<typeof client.identity.match.post>[1]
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
    const mutationDefaults = getPostIdentityMatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdentityVerificationCreateMutationKey() {
  return ['identity_verification', '/identity_verification/create', 'POST'] as const
}

export function getPostIdentityVerificationCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.identity_verification.create.post>[0]
      options?: Parameters<typeof client.identity_verification.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityVerificationCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity_verification.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityVerificationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.identity_verification.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.identity_verification.create.post>[0]
            options?: Parameters<typeof client.identity_verification.create.post>[1]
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
    const mutationDefaults = getPostIdentityVerificationCreateMutationOptions<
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

export function getPostIdentityVerificationGetMutationKey() {
  return ['identity_verification', '/identity_verification/get', 'POST'] as const
}

export function getPostIdentityVerificationGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.identity_verification.get.post>[0]
      options?: Parameters<typeof client.identity_verification.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityVerificationGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity_verification.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityVerificationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.identity_verification.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.identity_verification.get.post>[0]
            options?: Parameters<typeof client.identity_verification.get.post>[1]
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
    const mutationDefaults = getPostIdentityVerificationGetMutationOptions<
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

export function getPostIdentityVerificationListMutationKey() {
  return ['identity_verification', '/identity_verification/list', 'POST'] as const
}

export function getPostIdentityVerificationListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.identity_verification.list.post>[0]
      options?: Parameters<typeof client.identity_verification.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityVerificationListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity_verification.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityVerificationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.identity_verification.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.identity_verification.list.post>[0]
            options?: Parameters<typeof client.identity_verification.list.post>[1]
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
    const mutationDefaults = getPostIdentityVerificationListMutationOptions<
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

export function getPostIdentityVerificationRetryMutationKey() {
  return ['identity_verification', '/identity_verification/retry', 'POST'] as const
}

export function getPostIdentityVerificationRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.retry.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.retry.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.identity_verification.retry.post>[0]
      options?: Parameters<typeof client.identity_verification.retry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityVerificationRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity_verification.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityVerificationRetry<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.retry.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.identity_verification.retry.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.identity_verification.retry.post>[0]
            options?: Parameters<typeof client.identity_verification.retry.post>[1]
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
    const mutationDefaults = getPostIdentityVerificationRetryMutationOptions<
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

export function getPostIncomeVerificationCreateMutationKey() {
  return ['income', '/income/verification/create', 'POST'] as const
}

export function getPostIncomeVerificationCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.income.verification.create.post>[0]
      options?: Parameters<typeof client.income.verification.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIncomeVerificationCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.income.verification.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIncomeVerificationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.income.verification.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.income.verification.create.post>[0]
            options?: Parameters<typeof client.income.verification.create.post>[1]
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
    const mutationDefaults = getPostIncomeVerificationCreateMutationOptions<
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

export function getPostIncomeVerificationDocumentsDownloadMutationKey() {
  return ['income', '/income/verification/documents/download', 'POST'] as const
}

export function getPostIncomeVerificationDocumentsDownloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.documents.download.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.documents.download.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.income.verification.documents.download.post>[0]
      options?: Parameters<typeof client.income.verification.documents.download.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIncomeVerificationDocumentsDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.income.verification.documents.download.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostIncomeVerificationDocumentsDownload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.documents.download.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.income.verification.documents.download.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.income.verification.documents.download.post>[0]
            options?: Parameters<typeof client.income.verification.documents.download.post>[1]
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
    const mutationDefaults = getPostIncomeVerificationDocumentsDownloadMutationOptions<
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

export function getPostIncomeVerificationPaystubsGetMutationKey() {
  return ['income', '/income/verification/paystubs/get', 'POST'] as const
}

export function getPostIncomeVerificationPaystubsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.income.verification.paystubs.get.post>[0]
      options?: Parameters<typeof client.income.verification.paystubs.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIncomeVerificationPaystubsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.income.verification.paystubs.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIncomeVerificationPaystubsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.income.verification.paystubs.get.post>[0]
            options?: Parameters<typeof client.income.verification.paystubs.get.post>[1]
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
    const mutationDefaults = getPostIncomeVerificationPaystubsGetMutationOptions<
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

export function getPostIncomeVerificationPrecheckMutationKey() {
  return ['income', '/income/verification/precheck', 'POST'] as const
}

export function getPostIncomeVerificationPrecheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.precheck.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.precheck.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.income.verification.precheck.post>[0]
      options?: Parameters<typeof client.income.verification.precheck.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIncomeVerificationPrecheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.income.verification.precheck.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIncomeVerificationPrecheck<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.precheck.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.income.verification.precheck.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.income.verification.precheck.post>[0]
            options?: Parameters<typeof client.income.verification.precheck.post>[1]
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
    const mutationDefaults = getPostIncomeVerificationPrecheckMutationOptions<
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

export function getPostIncomeVerificationTaxformsGetMutationKey() {
  return ['income', '/income/verification/taxforms/get', 'POST'] as const
}

export function getPostIncomeVerificationTaxformsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.income.verification.taxforms.get.post>[0]
      options?: Parameters<typeof client.income.verification.taxforms.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIncomeVerificationTaxformsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.income.verification.taxforms.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIncomeVerificationTaxformsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.income.verification.taxforms.get.post>[0]
            options?: Parameters<typeof client.income.verification.taxforms.get.post>[1]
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
    const mutationDefaults = getPostIncomeVerificationTaxformsGetMutationOptions<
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

export function getPostInstitutionsGetMutationKey() {
  return ['institutions', '/institutions/get', 'POST'] as const
}

export function getPostInstitutionsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.institutions.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.institutions.get.post>[0]
      options?: Parameters<typeof client.institutions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstitutionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.institutions.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstitutionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.institutions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.institutions.get.post>[0]
            options?: Parameters<typeof client.institutions.get.post>[1]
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
    const mutationDefaults = getPostInstitutionsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInstitutionsGetByIdMutationKey() {
  return ['institutions', '/institutions/get_by_id', 'POST'] as const
}

export function getPostInstitutionsGetByIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get_by_id.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.institutions.get_by_id.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.institutions.get_by_id.post>[0]
      options?: Parameters<typeof client.institutions.get_by_id.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstitutionsGetByIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.institutions.get_by_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstitutionsGetById<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get_by_id.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.institutions.get_by_id.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.institutions.get_by_id.post>[0]
            options?: Parameters<typeof client.institutions.get_by_id.post>[1]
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
    const mutationDefaults = getPostInstitutionsGetByIdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInstitutionsSearchMutationKey() {
  return ['institutions', '/institutions/search', 'POST'] as const
}

export function getPostInstitutionsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.institutions.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.institutions.search.post>[0]
      options?: Parameters<typeof client.institutions.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstitutionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.institutions.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstitutionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.institutions.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.institutions.search.post>[0]
            options?: Parameters<typeof client.institutions.search.post>[1]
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
    const mutationDefaults = getPostInstitutionsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInvestmentsHoldingsGetMutationKey() {
  return ['investments', '/investments/holdings/get', 'POST'] as const
}

export function getPostInvestmentsHoldingsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.investments.holdings.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.investments.holdings.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.investments.holdings.get.post>[0]
      options?: Parameters<typeof client.investments.holdings.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvestmentsHoldingsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.investments.holdings.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvestmentsHoldingsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.investments.holdings.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.investments.holdings.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.investments.holdings.get.post>[0]
            options?: Parameters<typeof client.investments.holdings.get.post>[1]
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
    const mutationDefaults = getPostInvestmentsHoldingsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInvestmentsTransactionsGetMutationKey() {
  return ['investments', '/investments/transactions/get', 'POST'] as const
}

export function getPostInvestmentsTransactionsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.investments.transactions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.investments.transactions.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.investments.transactions.get.post>[0]
      options?: Parameters<typeof client.investments.transactions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvestmentsTransactionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.investments.transactions.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvestmentsTransactionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.investments.transactions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.investments.transactions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.investments.transactions.get.post>[0]
            options?: Parameters<typeof client.investments.transactions.get.post>[1]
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
    const mutationDefaults = getPostInvestmentsTransactionsGetMutationOptions<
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

export function getPostItemAccessTokenInvalidateMutationKey() {
  return ['item', '/item/access_token/invalidate', 'POST'] as const
}

export function getPostItemAccessTokenInvalidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.item.access_token.invalidate.post>[0]
      options?: Parameters<typeof client.item.access_token.invalidate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemAccessTokenInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.access_token.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemAccessTokenInvalidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.access_token.invalidate.post>[0]
            options?: Parameters<typeof client.item.access_token.invalidate.post>[1]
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
    const mutationDefaults = getPostItemAccessTokenInvalidateMutationOptions<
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

export function getPostItemActivityListMutationKey() {
  return ['item', '/item/activity/list', 'POST'] as const
}

export function getPostItemActivityListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.activity.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.activity.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.activity.list.post>[0]
      options?: Parameters<typeof client.item.activity.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemActivityListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.activity.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemActivityList<
  TError = Exclude<Awaited<ReturnType<typeof client.item.activity.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.activity.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.activity.list.post>[0]
            options?: Parameters<typeof client.item.activity.list.post>[1]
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
    const mutationDefaults = getPostItemActivityListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemApplicationListMutationKey() {
  return ['item', '/item/application/list', 'POST'] as const
}

export function getPostItemApplicationListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.application.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.application.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.application.list.post>[0]
      options?: Parameters<typeof client.item.application.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemApplicationListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.application.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemApplicationList<
  TError = Exclude<Awaited<ReturnType<typeof client.item.application.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.application.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.application.list.post>[0]
            options?: Parameters<typeof client.item.application.list.post>[1]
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
    const mutationDefaults = getPostItemApplicationListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemApplicationScopesUpdateMutationKey() {
  return ['item', '/item/application/scopes/update', 'POST'] as const
}

export function getPostItemApplicationScopesUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.application.scopes.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.item.application.scopes.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.item.application.scopes.update.post>[0]
      options?: Parameters<typeof client.item.application.scopes.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemApplicationScopesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.application.scopes.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemApplicationScopesUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.application.scopes.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.application.scopes.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.application.scopes.update.post>[0]
            options?: Parameters<typeof client.item.application.scopes.update.post>[1]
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
    const mutationDefaults = getPostItemApplicationScopesUpdateMutationOptions<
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

export function getPostItemGetMutationKey() {
  return ['item', '/item/get', 'POST'] as const
}

export function getPostItemGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.get.post>[0]
      options?: Parameters<typeof client.item.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemGet<
  TError = Exclude<Awaited<ReturnType<typeof client.item.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.item.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.item.get.post>[0]
            options?: Parameters<typeof client.item.get.post>[1]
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
    const mutationDefaults = getPostItemGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemImportMutationKey() {
  return ['item', '/item/import', 'POST'] as const
}

export function getPostItemImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.import.post>[0]
      options?: Parameters<typeof client.item.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemImport<
  TError = Exclude<Awaited<ReturnType<typeof client.item.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.item.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.item.import.post>[0]
            options?: Parameters<typeof client.item.import.post>[1]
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
    const mutationDefaults = getPostItemImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemPublicTokenCreateMutationKey() {
  return ['item', '/item/public_token/create', 'POST'] as const
}

export function getPostItemPublicTokenCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.public_token.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.item.public_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.item.public_token.create.post>[0]
      options?: Parameters<typeof client.item.public_token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemPublicTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.public_token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemPublicTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.public_token.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.public_token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.public_token.create.post>[0]
            options?: Parameters<typeof client.item.public_token.create.post>[1]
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
    const mutationDefaults = getPostItemPublicTokenCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemPublicTokenExchangeMutationKey() {
  return ['item', '/item/public_token/exchange', 'POST'] as const
}

export function getPostItemPublicTokenExchangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.public_token.exchange.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.item.public_token.exchange.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.item.public_token.exchange.post>[0]
      options?: Parameters<typeof client.item.public_token.exchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemPublicTokenExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.public_token.exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemPublicTokenExchange<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.public_token.exchange.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.public_token.exchange.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.public_token.exchange.post>[0]
            options?: Parameters<typeof client.item.public_token.exchange.post>[1]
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
    const mutationDefaults = getPostItemPublicTokenExchangeMutationOptions<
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

export function getPostItemRemoveMutationKey() {
  return ['item', '/item/remove', 'POST'] as const
}

export function getPostItemRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.remove.post>[0]
      options?: Parameters<typeof client.item.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.item.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.item.remove.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.item.remove.post>[0]
            options?: Parameters<typeof client.item.remove.post>[1]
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
    const mutationDefaults = getPostItemRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemWebhookUpdateMutationKey() {
  return ['item', '/item/webhook/update', 'POST'] as const
}

export function getPostItemWebhookUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.webhook.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.webhook.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.webhook.update.post>[0]
      options?: Parameters<typeof client.item.webhook.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemWebhookUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.webhook.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemWebhookUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.webhook.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.item.webhook.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.item.webhook.update.post>[0]
            options?: Parameters<typeof client.item.webhook.update.post>[1]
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
    const mutationDefaults = getPostItemWebhookUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLiabilitiesGetMutationKey() {
  return ['liabilities', '/liabilities/get', 'POST'] as const
}

export function getPostLiabilitiesGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.liabilities.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.liabilities.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.liabilities.get.post>[0]
      options?: Parameters<typeof client.liabilities.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiabilitiesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.liabilities.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiabilitiesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.liabilities.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.liabilities.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.liabilities.get.post>[0]
            options?: Parameters<typeof client.liabilities.get.post>[1]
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
    const mutationDefaults = getPostLiabilitiesGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLinkOauthCorrelationIdExchangeMutationKey() {
  return ['link', '/link/oauth/correlation_id/exchange', 'POST'] as const
}

export function getPostLinkOauthCorrelationIdExchangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[0]
      options?: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkOauthCorrelationIdExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.link.oauth.correlation_id.exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinkOauthCorrelationIdExchange<
  TError = Exclude<
    Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[0]
            options?: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[1]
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
    const mutationDefaults = getPostLinkOauthCorrelationIdExchangeMutationOptions<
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

export function getPostLinkTokenCreateMutationKey() {
  return ['link', '/link/token/create', 'POST'] as const
}

export function getPostLinkTokenCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.link.token.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.link.token.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.link.token.create.post>[0]
      options?: Parameters<typeof client.link.token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.link.token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinkTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.link.token.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.link.token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.link.token.create.post>[0]
            options?: Parameters<typeof client.link.token.create.post>[1]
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
    const mutationDefaults = getPostLinkTokenCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLinkTokenGetMutationKey() {
  return ['link', '/link/token/get', 'POST'] as const
}

export function getPostLinkTokenGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.link.token.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.link.token.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.link.token.get.post>[0]
      options?: Parameters<typeof client.link.token.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkTokenGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.link.token.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinkTokenGet<
  TError = Exclude<Awaited<ReturnType<typeof client.link.token.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.link.token.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.link.token.get.post>[0]
            options?: Parameters<typeof client.link.token.get.post>[1]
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
    const mutationDefaults = getPostLinkTokenGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLinkDeliveryCreateMutationKey() {
  return ['link_delivery', '/link_delivery/create', 'POST'] as const
}

export function getPostLinkDeliveryCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.link_delivery.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.link_delivery.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.link_delivery.create.post>[0]
      options?: Parameters<typeof client.link_delivery.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkDeliveryCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.link_delivery.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinkDeliveryCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.link_delivery.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.link_delivery.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.link_delivery.create.post>[0]
            options?: Parameters<typeof client.link_delivery.create.post>[1]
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
    const mutationDefaults = getPostLinkDeliveryCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLinkDeliveryGetMutationKey() {
  return ['link_delivery', '/link_delivery/get', 'POST'] as const
}

export function getPostLinkDeliveryGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.link_delivery.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.link_delivery.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.link_delivery.get.post>[0]
      options?: Parameters<typeof client.link_delivery.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkDeliveryGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.link_delivery.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinkDeliveryGet<
  TError = Exclude<Awaited<ReturnType<typeof client.link_delivery.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.link_delivery.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.link_delivery.get.post>[0]
            options?: Parameters<typeof client.link_delivery.get.post>[1]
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
    const mutationDefaults = getPostLinkDeliveryGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPartnerCustomerCreateMutationKey() {
  return ['partner', '/partner/customer/create', 'POST'] as const
}

export function getPostPartnerCustomerCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.partner.customer.create.post>[0]
      options?: Parameters<typeof client.partner.customer.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnerCustomerCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partner.customer.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartnerCustomerCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partner.customer.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.partner.customer.create.post>[0]
            options?: Parameters<typeof client.partner.customer.create.post>[1]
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
    const mutationDefaults = getPostPartnerCustomerCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPartnerCustomerEnableMutationKey() {
  return ['partner', '/partner/customer/enable', 'POST'] as const
}

export function getPostPartnerCustomerEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.enable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.partner.customer.enable.post>[0]
      options?: Parameters<typeof client.partner.customer.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnerCustomerEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partner.customer.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartnerCustomerEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partner.customer.enable.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.partner.customer.enable.post>[0]
            options?: Parameters<typeof client.partner.customer.enable.post>[1]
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
    const mutationDefaults = getPostPartnerCustomerEnableMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPartnerCustomerGetMutationKey() {
  return ['partner', '/partner/customer/get', 'POST'] as const
}

export function getPostPartnerCustomerGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.partner.customer.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.partner.customer.get.post>[0]
      options?: Parameters<typeof client.partner.customer.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnerCustomerGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partner.customer.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartnerCustomerGet<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partner.customer.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.partner.customer.get.post>[0]
            options?: Parameters<typeof client.partner.customer.get.post>[1]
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
    const mutationDefaults = getPostPartnerCustomerGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPartnerCustomerOauthInstitutionsGetMutationKey() {
  return ['partner', '/partner/customer/oauth_institutions/get', 'POST'] as const
}

export function getPostPartnerCustomerOauthInstitutionsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[0]
      options?: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnerCustomerOauthInstitutionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partner.customer.oauth_institutions.get.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPartnerCustomerOauthInstitutionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[0]
            options?: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[1]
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
    const mutationDefaults = getPostPartnerCustomerOauthInstitutionsGetMutationOptions<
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

export function getPostPartnerCustomerRemoveMutationKey() {
  return ['partner', '/partner/customer/remove', 'POST'] as const
}

export function getPostPartnerCustomerRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.partner.customer.remove.post>[0]
      options?: Parameters<typeof client.partner.customer.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnerCustomerRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partner.customer.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartnerCustomerRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partner.customer.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.partner.customer.remove.post>[0]
            options?: Parameters<typeof client.partner.customer.remove.post>[1]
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
    const mutationDefaults = getPostPartnerCustomerRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentInitiationConsentCreateMutationKey() {
  return ['payment_initiation', '/payment_initiation/consent/create', 'POST'] as const
}

export function getPostPaymentInitiationConsentCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.consent.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationConsentCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.consent.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationConsentCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.consent.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.create.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationConsentCreateMutationOptions<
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

export function getPostPaymentInitiationConsentGetMutationKey() {
  return ['payment_initiation', '/payment_initiation/consent/get', 'POST'] as const
}

export function getPostPaymentInitiationConsentGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.consent.get.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationConsentGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.consent.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationConsentGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.consent.get.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.get.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationConsentGetMutationOptions<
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

export function getPostPaymentInitiationConsentPaymentExecuteMutationKey() {
  return ['payment_initiation', '/payment_initiation/consent/payment/execute', 'POST'] as const
}

export function getPostPaymentInitiationConsentPaymentExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationConsentPaymentExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.consent.payment.execute.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationConsentPaymentExecute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationConsentPaymentExecuteMutationOptions<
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

export function getPostPaymentInitiationConsentRevokeMutationKey() {
  return ['payment_initiation', '/payment_initiation/consent/revoke', 'POST'] as const
}

export function getPostPaymentInitiationConsentRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.consent.revoke.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationConsentRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.consent.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationConsentRevoke<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.consent.revoke.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.revoke.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationConsentRevokeMutationOptions<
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

export function getPostPaymentInitiationPaymentCreateMutationKey() {
  return ['payment_initiation', '/payment_initiation/payment/create', 'POST'] as const
}

export function getPostPaymentInitiationPaymentCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.payment.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationPaymentCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.payment.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationPaymentCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.payment.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.create.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationPaymentCreateMutationOptions<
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

export function getPostPaymentInitiationPaymentGetMutationKey() {
  return ['payment_initiation', '/payment_initiation/payment/get', 'POST'] as const
}

export function getPostPaymentInitiationPaymentGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.payment.get.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationPaymentGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.payment.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationPaymentGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.payment.get.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.get.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationPaymentGetMutationOptions<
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

export function getPostPaymentInitiationPaymentListMutationKey() {
  return ['payment_initiation', '/payment_initiation/payment/list', 'POST'] as const
}

export function getPostPaymentInitiationPaymentListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.payment.list.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationPaymentListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.payment.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationPaymentList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.payment.list.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.list.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationPaymentListMutationOptions<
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

export function getPostPaymentInitiationPaymentReverseMutationKey() {
  return ['payment_initiation', '/payment_initiation/payment/reverse', 'POST'] as const
}

export function getPostPaymentInitiationPaymentReverseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.payment.reverse.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.reverse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationPaymentReverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.payment.reverse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationPaymentReverse<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.payment.reverse.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.reverse.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationPaymentReverseMutationOptions<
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

export function getPostPaymentInitiationPaymentTokenCreateMutationKey() {
  return ['payment_initiation', '/payment_initiation/payment/token/create', 'POST'] as const
}

export function getPostPaymentInitiationPaymentTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.payment.token.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationPaymentTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.payment.token.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationPaymentTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.payment.token.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.token.create.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationPaymentTokenCreateMutationOptions<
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

export function getPostPaymentInitiationRecipientCreateMutationKey() {
  return ['payment_initiation', '/payment_initiation/recipient/create', 'POST'] as const
}

export function getPostPaymentInitiationRecipientCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.recipient.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.recipient.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationRecipientCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.recipient.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationRecipientCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.recipient.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.recipient.create.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationRecipientCreateMutationOptions<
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

export function getPostPaymentInitiationRecipientGetMutationKey() {
  return ['payment_initiation', '/payment_initiation/recipient/get', 'POST'] as const
}

export function getPostPaymentInitiationRecipientGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.recipient.get.post>[0]
      options?: Parameters<typeof client.payment_initiation.recipient.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationRecipientGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.recipient.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationRecipientGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.recipient.get.post>[0]
            options?: Parameters<typeof client.payment_initiation.recipient.get.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationRecipientGetMutationOptions<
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

export function getPostPaymentInitiationRecipientListMutationKey() {
  return ['payment_initiation', '/payment_initiation/recipient/list', 'POST'] as const
}

export function getPostPaymentInitiationRecipientListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_initiation.recipient.list.post>[0]
      options?: Parameters<typeof client.payment_initiation.recipient.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInitiationRecipientListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_initiation.recipient.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInitiationRecipientList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_initiation.recipient.list.post>[0]
            options?: Parameters<typeof client.payment_initiation.recipient.list.post>[1]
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
    const mutationDefaults = getPostPaymentInitiationRecipientListMutationOptions<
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

export function getPostPaymentProfileCreateMutationKey() {
  return ['payment_profile', '/payment_profile/create', 'POST'] as const
}

export function getPostPaymentProfileCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_profile.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_profile.create.post>[0]
      options?: Parameters<typeof client.payment_profile.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentProfileCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_profile.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentProfileCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_profile.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_profile.create.post>[0]
            options?: Parameters<typeof client.payment_profile.create.post>[1]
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
    const mutationDefaults = getPostPaymentProfileCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentProfileGetMutationKey() {
  return ['payment_profile', '/payment_profile/get', 'POST'] as const
}

export function getPostPaymentProfileGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment_profile.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment_profile.get.post>[0]
      options?: Parameters<typeof client.payment_profile.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentProfileGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_profile.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentProfileGet<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_profile.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_profile.get.post>[0]
            options?: Parameters<typeof client.payment_profile.get.post>[1]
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
    const mutationDefaults = getPostPaymentProfileGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentProfileRemoveMutationKey() {
  return ['payment_profile', '/payment_profile/remove', 'POST'] as const
}

export function getPostPaymentProfileRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_profile.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.payment_profile.remove.post>[0]
      options?: Parameters<typeof client.payment_profile.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentProfileRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_profile.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentProfileRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_profile.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_profile.remove.post>[0]
            options?: Parameters<typeof client.payment_profile.remove.post>[1]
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
    const mutationDefaults = getPostPaymentProfileRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProcessorApexProcessorTokenCreateMutationKey() {
  return ['processor', '/processor/apex/processor_token/create', 'POST'] as const
}

export function getPostProcessorApexProcessorTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.apex.processor_token.create.post>[0]
      options?: Parameters<typeof client.processor.apex.processor_token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorApexProcessorTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.apex.processor_token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorApexProcessorTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.apex.processor_token.create.post>[0]
            options?: Parameters<typeof client.processor.apex.processor_token.create.post>[1]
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
    const mutationDefaults = getPostProcessorApexProcessorTokenCreateMutationOptions<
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

export function getPostProcessorAuthGetMutationKey() {
  return ['processor', '/processor/auth/get', 'POST'] as const
}

export function getPostProcessorAuthGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.auth.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.processor.auth.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.processor.auth.get.post>[0]
      options?: Parameters<typeof client.processor.auth.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorAuthGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.auth.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorAuthGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.auth.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.auth.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.auth.get.post>[0]
            options?: Parameters<typeof client.processor.auth.get.post>[1]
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
    const mutationDefaults = getPostProcessorAuthGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProcessorBalanceGetMutationKey() {
  return ['processor', '/processor/balance/get', 'POST'] as const
}

export function getPostProcessorBalanceGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.balance.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.processor.balance.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.processor.balance.get.post>[0]
      options?: Parameters<typeof client.processor.balance.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorBalanceGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.balance.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorBalanceGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.balance.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.balance.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.balance.get.post>[0]
            options?: Parameters<typeof client.processor.balance.get.post>[1]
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
    const mutationDefaults = getPostProcessorBalanceGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProcessorBankTransferCreateMutationKey() {
  return ['processor', '/processor/bank_transfer/create', 'POST'] as const
}

export function getPostProcessorBankTransferCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.bank_transfer.create.post>[0]
      options?: Parameters<typeof client.processor.bank_transfer.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorBankTransferCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.bank_transfer.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorBankTransferCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.bank_transfer.create.post>[0]
            options?: Parameters<typeof client.processor.bank_transfer.create.post>[1]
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
    const mutationDefaults = getPostProcessorBankTransferCreateMutationOptions<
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

export function getPostProcessorIdentityGetMutationKey() {
  return ['processor', '/processor/identity/get', 'POST'] as const
}

export function getPostProcessorIdentityGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.identity.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.identity.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.identity.get.post>[0]
      options?: Parameters<typeof client.processor.identity.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorIdentityGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.identity.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorIdentityGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.identity.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.identity.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.identity.get.post>[0]
            options?: Parameters<typeof client.processor.identity.get.post>[1]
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
    const mutationDefaults = getPostProcessorIdentityGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProcessorSignalDecisionReportMutationKey() {
  return ['processor', '/processor/signal/decision/report', 'POST'] as const
}

export function getPostProcessorSignalDecisionReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.signal.decision.report.post>[0]
      options?: Parameters<typeof client.processor.signal.decision.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorSignalDecisionReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.signal.decision.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorSignalDecisionReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.signal.decision.report.post>[0]
            options?: Parameters<typeof client.processor.signal.decision.report.post>[1]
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
    const mutationDefaults = getPostProcessorSignalDecisionReportMutationOptions<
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

export function getPostProcessorSignalEvaluateMutationKey() {
  return ['processor', '/processor/signal/evaluate', 'POST'] as const
}

export function getPostProcessorSignalEvaluateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.signal.evaluate.post>[0]
      options?: Parameters<typeof client.processor.signal.evaluate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorSignalEvaluateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.signal.evaluate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorSignalEvaluate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.signal.evaluate.post>[0]
            options?: Parameters<typeof client.processor.signal.evaluate.post>[1]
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
    const mutationDefaults = getPostProcessorSignalEvaluateMutationOptions<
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

export function getPostProcessorSignalReturnReportMutationKey() {
  return ['processor', '/processor/signal/return/report', 'POST'] as const
}

export function getPostProcessorSignalReturnReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.return.report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.return.report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.signal.return.report.post>[0]
      options?: Parameters<typeof client.processor.signal.return.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorSignalReturnReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.signal.return.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorSignalReturnReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.return.report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.signal.return.report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.signal.return.report.post>[0]
            options?: Parameters<typeof client.processor.signal.return.report.post>[1]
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
    const mutationDefaults = getPostProcessorSignalReturnReportMutationOptions<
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

export function getPostProcessorStripeBankAccountTokenCreateMutationKey() {
  return ['processor', '/processor/stripe/bank_account_token/create', 'POST'] as const
}

export function getPostProcessorStripeBankAccountTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[0]
      options?: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorStripeBankAccountTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.stripe.bank_account_token.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorStripeBankAccountTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[0]
            options?: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[1]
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
    const mutationDefaults = getPostProcessorStripeBankAccountTokenCreateMutationOptions<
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

export function getPostProcessorTokenCreateMutationKey() {
  return ['processor', '/processor/token/create', 'POST'] as const
}

export function getPostProcessorTokenCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.token.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.processor.token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.processor.token.create.post>[0]
      options?: Parameters<typeof client.processor.token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcessorTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.processor.token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcessorTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.token.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.processor.token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.processor.token.create.post>[0]
            options?: Parameters<typeof client.processor.token.create.post>[1]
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
    const mutationDefaults = getPostProcessorTokenCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSandboxBankTransferFireWebhookMutationKey() {
  return ['sandbox', '/sandbox/bank_transfer/fire_webhook', 'POST'] as const
}

export function getPostSandboxBankTransferFireWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxBankTransferFireWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.bank_transfer.fire_webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxBankTransferFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[1]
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
    const mutationDefaults = getPostSandboxBankTransferFireWebhookMutationOptions<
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

export function getPostSandboxBankTransferSimulateMutationKey() {
  return ['sandbox', '/sandbox/bank_transfer/simulate', 'POST'] as const
}

export function getPostSandboxBankTransferSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxBankTransferSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.bank_transfer.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxBankTransferSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[1]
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
    const mutationDefaults = getPostSandboxBankTransferSimulateMutationOptions<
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

export function getPostSandboxIncomeFireWebhookMutationKey() {
  return ['sandbox', '/sandbox/income/fire_webhook', 'POST'] as const
}

export function getPostSandboxIncomeFireWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.income.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.income.fire_webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxIncomeFireWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.income.fire_webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxIncomeFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.income.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.income.fire_webhook.post>[1]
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
    const mutationDefaults = getPostSandboxIncomeFireWebhookMutationOptions<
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

export function getPostSandboxItemFireWebhookMutationKey() {
  return ['sandbox', '/sandbox/item/fire_webhook', 'POST'] as const
}

export function getPostSandboxItemFireWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.item.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.item.fire_webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxItemFireWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.item.fire_webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxItemFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.item.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.item.fire_webhook.post>[1]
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
    const mutationDefaults = getPostSandboxItemFireWebhookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSandboxItemResetLoginMutationKey() {
  return ['sandbox', '/sandbox/item/reset_login', 'POST'] as const
}

export function getPostSandboxItemResetLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.item.reset_login.post>[0]
      options?: Parameters<typeof client.sandbox.item.reset_login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxItemResetLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.item.reset_login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxItemResetLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.item.reset_login.post>[0]
            options?: Parameters<typeof client.sandbox.item.reset_login.post>[1]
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
    const mutationDefaults = getPostSandboxItemResetLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSandboxItemSetVerificationStatusMutationKey() {
  return ['sandbox', '/sandbox/item/set_verification_status', 'POST'] as const
}

export function getPostSandboxItemSetVerificationStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.item.set_verification_status.post>[0]
      options?: Parameters<typeof client.sandbox.item.set_verification_status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxItemSetVerificationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.item.set_verification_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxItemSetVerificationStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.item.set_verification_status.post>[0]
            options?: Parameters<typeof client.sandbox.item.set_verification_status.post>[1]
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
    const mutationDefaults = getPostSandboxItemSetVerificationStatusMutationOptions<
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

export function getPostSandboxOauthSelectAccountsMutationKey() {
  return ['sandbox', '/sandbox/oauth/select_accounts', 'POST'] as const
}

export function getPostSandboxOauthSelectAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.oauth.select_accounts.post>[0]
      options?: Parameters<typeof client.sandbox.oauth.select_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxOauthSelectAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.oauth.select_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxOauthSelectAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.oauth.select_accounts.post>[0]
            options?: Parameters<typeof client.sandbox.oauth.select_accounts.post>[1]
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
    const mutationDefaults = getPostSandboxOauthSelectAccountsMutationOptions<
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

export function getPostSandboxPaymentProfileResetLoginMutationKey() {
  return ['sandbox', '/sandbox/payment_profile/reset_login', 'POST'] as const
}

export function getPostSandboxPaymentProfileResetLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[0]
      options?: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxPaymentProfileResetLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.payment_profile.reset_login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxPaymentProfileResetLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[0]
            options?: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[1]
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
    const mutationDefaults = getPostSandboxPaymentProfileResetLoginMutationOptions<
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

export function getPostSandboxProcessorTokenCreateMutationKey() {
  return ['sandbox', '/sandbox/processor_token/create', 'POST'] as const
}

export function getPostSandboxProcessorTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.processor_token.create.post>[0]
      options?: Parameters<typeof client.sandbox.processor_token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxProcessorTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.processor_token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxProcessorTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.processor_token.create.post>[0]
            options?: Parameters<typeof client.sandbox.processor_token.create.post>[1]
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
    const mutationDefaults = getPostSandboxProcessorTokenCreateMutationOptions<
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

export function getPostSandboxPublicTokenCreateMutationKey() {
  return ['sandbox', '/sandbox/public_token/create', 'POST'] as const
}

export function getPostSandboxPublicTokenCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.public_token.create.post>[0]
      options?: Parameters<typeof client.sandbox.public_token.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxPublicTokenCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.public_token.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxPublicTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.public_token.create.post>[0]
            options?: Parameters<typeof client.sandbox.public_token.create.post>[1]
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
    const mutationDefaults = getPostSandboxPublicTokenCreateMutationOptions<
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

export function getPostSandboxTransferFireWebhookMutationKey() {
  return ['sandbox', '/sandbox/transfer/fire_webhook', 'POST'] as const
}

export function getPostSandboxTransferFireWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferFireWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.fire_webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[1]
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
    const mutationDefaults = getPostSandboxTransferFireWebhookMutationOptions<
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

export function getPostSandboxTransferRepaymentSimulateMutationKey() {
  return ['sandbox', '/sandbox/transfer/repayment/simulate', 'POST'] as const
}

export function getPostSandboxTransferRepaymentSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.repayment.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.repayment.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.repayment.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.repayment.simulate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferRepaymentSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.repayment.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferRepaymentSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.repayment.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.repayment.simulate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.repayment.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.repayment.simulate.post>[1]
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
    const mutationDefaults = getPostSandboxTransferRepaymentSimulateMutationOptions<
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

export function getPostSandboxTransferSimulateMutationKey() {
  return ['sandbox', '/sandbox/transfer/simulate', 'POST'] as const
}

export function getPostSandboxTransferSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.simulate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.simulate.post>[1]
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
    const mutationDefaults = getPostSandboxTransferSimulateMutationOptions<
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

export function getPostSandboxTransferSweepSimulateMutationKey() {
  return ['sandbox', '/sandbox/transfer/sweep/simulate', 'POST'] as const
}

export function getPostSandboxTransferSweepSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferSweepSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.sweep.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferSweepSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[1]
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
    const mutationDefaults = getPostSandboxTransferSweepSimulateMutationOptions<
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

export function getPostSandboxTransferTestClockAdvanceMutationKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/advance', 'POST'] as const
}

export function getPostSandboxTransferTestClockAdvanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferTestClockAdvanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.test_clock.advance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferTestClockAdvance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[1]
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
    const mutationDefaults = getPostSandboxTransferTestClockAdvanceMutationOptions<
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

export function getPostSandboxTransferTestClockCreateMutationKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/create', 'POST'] as const
}

export function getPostSandboxTransferTestClockCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferTestClockCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.test_clock.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferTestClockCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[1]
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
    const mutationDefaults = getPostSandboxTransferTestClockCreateMutationOptions<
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

export function getPostSandboxTransferTestClockGetMutationKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/get', 'POST'] as const
}

export function getPostSandboxTransferTestClockGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferTestClockGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.test_clock.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferTestClockGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[1]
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
    const mutationDefaults = getPostSandboxTransferTestClockGetMutationOptions<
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

export function getPostSandboxTransferTestClockListMutationKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/list', 'POST'] as const
}

export function getPostSandboxTransferTestClockListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransferTestClockListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.transfer.test_clock.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxTransferTestClockList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[1]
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
    const mutationDefaults = getPostSandboxTransferTestClockListMutationOptions<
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

export function getPostSignalDecisionReportMutationKey() {
  return ['signal', '/signal/decision/report', 'POST'] as const
}

export function getPostSignalDecisionReportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.decision.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signal.decision.report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signal.decision.report.post>[0]
      options?: Parameters<typeof client.signal.decision.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignalDecisionReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signal.decision.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignalDecisionReport<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.decision.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.signal.decision.report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.signal.decision.report.post>[0]
            options?: Parameters<typeof client.signal.decision.report.post>[1]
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
    const mutationDefaults = getPostSignalDecisionReportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSignalEvaluateMutationKey() {
  return ['signal', '/signal/evaluate', 'POST'] as const
}

export function getPostSignalEvaluateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.evaluate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signal.evaluate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signal.evaluate.post>[0]
      options?: Parameters<typeof client.signal.evaluate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignalEvaluateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signal.evaluate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignalEvaluate<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.evaluate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signal.evaluate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.signal.evaluate.post>[0]
            options?: Parameters<typeof client.signal.evaluate.post>[1]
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
    const mutationDefaults = getPostSignalEvaluateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSignalPrepareMutationKey() {
  return ['signal', '/signal/prepare', 'POST'] as const
}

export function getPostSignalPrepareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signal.prepare.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signal.prepare.post>[0]
      options?: Parameters<typeof client.signal.prepare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignalPrepareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signal.prepare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignalPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signal.prepare.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.signal.prepare.post>[0]
            options?: Parameters<typeof client.signal.prepare.post>[1]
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
    const mutationDefaults = getPostSignalPrepareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSignalReturnReportMutationKey() {
  return ['signal', '/signal/return/report', 'POST'] as const
}

export function getPostSignalReturnReportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.return.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signal.return.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signal.return.report.post>[0]
      options?: Parameters<typeof client.signal.return.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignalReturnReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signal.return.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignalReturnReport<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.return.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.signal.return.report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.signal.return.report.post>[0]
            options?: Parameters<typeof client.signal.return.report.post>[1]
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
    const mutationDefaults = getPostSignalReturnReportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionsEnrichMutationKey() {
  return ['transactions', '/transactions/enrich', 'POST'] as const
}

export function getPostTransactionsEnrichMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.enrich.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.enrich.post>[0]
      options?: Parameters<typeof client.transactions.enrich.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsEnrichMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.enrich.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.enrich.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.enrich.post>[0]
            options?: Parameters<typeof client.transactions.enrich.post>[1]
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
    const mutationDefaults = getPostTransactionsEnrichMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionsGetMutationKey() {
  return ['transactions', '/transactions/get', 'POST'] as const
}

export function getPostTransactionsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.get.post>[0]
      options?: Parameters<typeof client.transactions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.get.post>[0]
            options?: Parameters<typeof client.transactions.get.post>[1]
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
    const mutationDefaults = getPostTransactionsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionsRecurringGetMutationKey() {
  return ['transactions', '/transactions/recurring/get', 'POST'] as const
}

export function getPostTransactionsRecurringGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.recurring.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.recurring.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.recurring.get.post>[0]
      options?: Parameters<typeof client.transactions.recurring.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsRecurringGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.recurring.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsRecurringGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.recurring.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.recurring.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.recurring.get.post>[0]
            options?: Parameters<typeof client.transactions.recurring.get.post>[1]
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
    const mutationDefaults = getPostTransactionsRecurringGetMutationOptions<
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

export function getPostTransactionsRefreshMutationKey() {
  return ['transactions', '/transactions/refresh', 'POST'] as const
}

export function getPostTransactionsRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.refresh.post>[0]
      options?: Parameters<typeof client.transactions.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.refresh.post>[0]
            options?: Parameters<typeof client.transactions.refresh.post>[1]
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
    const mutationDefaults = getPostTransactionsRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionsSyncMutationKey() {
  return ['transactions', '/transactions/sync', 'POST'] as const
}

export function getPostTransactionsSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.sync.post>[0]
      options?: Parameters<typeof client.transactions.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.sync.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.sync.post>[0]
            options?: Parameters<typeof client.transactions.sync.post>[1]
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
    const mutationDefaults = getPostTransactionsSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferAuthorizationCreateMutationKey() {
  return ['transfer', '/transfer/authorization/create', 'POST'] as const
}

export function getPostTransferAuthorizationCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.authorization.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.authorization.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.authorization.create.post>[0]
      options?: Parameters<typeof client.transfer.authorization.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferAuthorizationCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.authorization.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferAuthorizationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.authorization.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.authorization.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.authorization.create.post>[0]
            options?: Parameters<typeof client.transfer.authorization.create.post>[1]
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
    const mutationDefaults = getPostTransferAuthorizationCreateMutationOptions<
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

export function getPostTransferCancelMutationKey() {
  return ['transfer', '/transfer/cancel', 'POST'] as const
}

export function getPostTransferCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.cancel.post>[0]
      options?: Parameters<typeof client.transfer.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transfer.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.cancel.post>[0]
            options?: Parameters<typeof client.transfer.cancel.post>[1]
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
    const mutationDefaults = getPostTransferCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferCapabilitiesGetMutationKey() {
  return ['transfer', '/transfer/capabilities/get', 'POST'] as const
}

export function getPostTransferCapabilitiesGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.capabilities.get.post>[0]
      options?: Parameters<typeof client.transfer.capabilities.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferCapabilitiesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.capabilities.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferCapabilitiesGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.capabilities.get.post>[0]
            options?: Parameters<typeof client.transfer.capabilities.get.post>[1]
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
    const mutationDefaults = getPostTransferCapabilitiesGetMutationOptions<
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

export function getPostTransferCreateMutationKey() {
  return ['transfer', '/transfer/create', 'POST'] as const
}

export function getPostTransferCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.create.post>[0]
      options?: Parameters<typeof client.transfer.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transfer.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.create.post>[0]
            options?: Parameters<typeof client.transfer.create.post>[1]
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
    const mutationDefaults = getPostTransferCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferEventListMutationKey() {
  return ['transfer', '/transfer/event/list', 'POST'] as const
}

export function getPostTransferEventListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.event.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.event.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.event.list.post>[0]
      options?: Parameters<typeof client.transfer.event.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferEventListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.event.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferEventList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.event.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.event.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.event.list.post>[0]
            options?: Parameters<typeof client.transfer.event.list.post>[1]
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
    const mutationDefaults = getPostTransferEventListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferEventSyncMutationKey() {
  return ['transfer', '/transfer/event/sync', 'POST'] as const
}

export function getPostTransferEventSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.event.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.event.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.event.sync.post>[0]
      options?: Parameters<typeof client.transfer.event.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferEventSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.event.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferEventSync<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.event.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.event.sync.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.event.sync.post>[0]
            options?: Parameters<typeof client.transfer.event.sync.post>[1]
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
    const mutationDefaults = getPostTransferEventSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferGetMutationKey() {
  return ['transfer', '/transfer/get', 'POST'] as const
}

export function getPostTransferGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.get.post>[0]
      options?: Parameters<typeof client.transfer.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transfer.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.get.post>[0]
            options?: Parameters<typeof client.transfer.get.post>[1]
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
    const mutationDefaults = getPostTransferGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferIntentCreateMutationKey() {
  return ['transfer', '/transfer/intent/create', 'POST'] as const
}

export function getPostTransferIntentCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.intent.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.intent.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.intent.create.post>[0]
      options?: Parameters<typeof client.transfer.intent.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferIntentCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.intent.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferIntentCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.intent.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.intent.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.intent.create.post>[0]
            options?: Parameters<typeof client.transfer.intent.create.post>[1]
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
    const mutationDefaults = getPostTransferIntentCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferIntentGetMutationKey() {
  return ['transfer', '/transfer/intent/get', 'POST'] as const
}

export function getPostTransferIntentGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.intent.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.intent.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.intent.get.post>[0]
      options?: Parameters<typeof client.transfer.intent.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferIntentGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.intent.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferIntentGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.intent.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.intent.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.intent.get.post>[0]
            options?: Parameters<typeof client.transfer.intent.get.post>[1]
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
    const mutationDefaults = getPostTransferIntentGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferListMutationKey() {
  return ['transfer', '/transfer/list', 'POST'] as const
}

export function getPostTransferListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.list.post>[0]
      options?: Parameters<typeof client.transfer.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transfer.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.list.post>[0]
            options?: Parameters<typeof client.transfer.list.post>[1]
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
    const mutationDefaults = getPostTransferListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferMigrateAccountMutationKey() {
  return ['transfer', '/transfer/migrate_account', 'POST'] as const
}

export function getPostTransferMigrateAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.migrate_account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.migrate_account.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.migrate_account.post>[0]
      options?: Parameters<typeof client.transfer.migrate_account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferMigrateAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.migrate_account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferMigrateAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.migrate_account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.migrate_account.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.migrate_account.post>[0]
            options?: Parameters<typeof client.transfer.migrate_account.post>[1]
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
    const mutationDefaults = getPostTransferMigrateAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferOriginatorCreateMutationKey() {
  return ['transfer', '/transfer/originator/create', 'POST'] as const
}

export function getPostTransferOriginatorCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.originator.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.originator.create.post>[0]
      options?: Parameters<typeof client.transfer.originator.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferOriginatorCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.originator.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferOriginatorCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.originator.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.originator.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.originator.create.post>[0]
            options?: Parameters<typeof client.transfer.originator.create.post>[1]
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
    const mutationDefaults = getPostTransferOriginatorCreateMutationOptions<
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

export function getPostTransferOriginatorGetMutationKey() {
  return ['transfer', '/transfer/originator/get', 'POST'] as const
}

export function getPostTransferOriginatorGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.originator.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.originator.get.post>[0]
      options?: Parameters<typeof client.transfer.originator.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferOriginatorGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.originator.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferOriginatorGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.originator.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.originator.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.originator.get.post>[0]
            options?: Parameters<typeof client.transfer.originator.get.post>[1]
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
    const mutationDefaults = getPostTransferOriginatorGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferOriginatorListMutationKey() {
  return ['transfer', '/transfer/originator/list', 'POST'] as const
}

export function getPostTransferOriginatorListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.originator.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.originator.list.post>[0]
      options?: Parameters<typeof client.transfer.originator.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferOriginatorListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.originator.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferOriginatorList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.originator.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.originator.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.originator.list.post>[0]
            options?: Parameters<typeof client.transfer.originator.list.post>[1]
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
    const mutationDefaults = getPostTransferOriginatorListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferQuestionnaireCreateMutationKey() {
  return ['transfer', '/transfer/questionnaire/create', 'POST'] as const
}

export function getPostTransferQuestionnaireCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.questionnaire.create.post>[0]
      options?: Parameters<typeof client.transfer.questionnaire.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferQuestionnaireCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.questionnaire.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferQuestionnaireCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.questionnaire.create.post>[0]
            options?: Parameters<typeof client.transfer.questionnaire.create.post>[1]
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
    const mutationDefaults = getPostTransferQuestionnaireCreateMutationOptions<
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

export function getPostTransferRecurringCancelMutationKey() {
  return ['transfer', '/transfer/recurring/cancel', 'POST'] as const
}

export function getPostTransferRecurringCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.recurring.cancel.post>[0]
      options?: Parameters<typeof client.transfer.recurring.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRecurringCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.recurring.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRecurringCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.recurring.cancel.post>[0]
            options?: Parameters<typeof client.transfer.recurring.cancel.post>[1]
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
    const mutationDefaults = getPostTransferRecurringCancelMutationOptions<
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

export function getPostTransferRecurringCreateMutationKey() {
  return ['transfer', '/transfer/recurring/create', 'POST'] as const
}

export function getPostTransferRecurringCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.recurring.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.recurring.create.post>[0]
      options?: Parameters<typeof client.transfer.recurring.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRecurringCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.recurring.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRecurringCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.recurring.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.recurring.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.recurring.create.post>[0]
            options?: Parameters<typeof client.transfer.recurring.create.post>[1]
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
    const mutationDefaults = getPostTransferRecurringCreateMutationOptions<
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

export function getPostTransferRecurringGetMutationKey() {
  return ['transfer', '/transfer/recurring/get', 'POST'] as const
}

export function getPostTransferRecurringGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.recurring.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.recurring.get.post>[0]
      options?: Parameters<typeof client.transfer.recurring.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRecurringGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.recurring.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRecurringGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.recurring.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.recurring.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.recurring.get.post>[0]
            options?: Parameters<typeof client.transfer.recurring.get.post>[1]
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
    const mutationDefaults = getPostTransferRecurringGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferRecurringListMutationKey() {
  return ['transfer', '/transfer/recurring/list', 'POST'] as const
}

export function getPostTransferRecurringListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.recurring.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.recurring.list.post>[0]
      options?: Parameters<typeof client.transfer.recurring.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRecurringListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.recurring.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRecurringList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.recurring.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.recurring.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.recurring.list.post>[0]
            options?: Parameters<typeof client.transfer.recurring.list.post>[1]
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
    const mutationDefaults = getPostTransferRecurringListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferRefundCancelMutationKey() {
  return ['transfer', '/transfer/refund/cancel', 'POST'] as const
}

export function getPostTransferRefundCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.refund.cancel.post>[0]
      options?: Parameters<typeof client.transfer.refund.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRefundCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.refund.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRefundCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.refund.cancel.post>[0]
            options?: Parameters<typeof client.transfer.refund.cancel.post>[1]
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
    const mutationDefaults = getPostTransferRefundCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferRefundCreateMutationKey() {
  return ['transfer', '/transfer/refund/create', 'POST'] as const
}

export function getPostTransferRefundCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.refund.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.refund.create.post>[0]
      options?: Parameters<typeof client.transfer.refund.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRefundCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.refund.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRefundCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.refund.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.refund.create.post>[0]
            options?: Parameters<typeof client.transfer.refund.create.post>[1]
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
    const mutationDefaults = getPostTransferRefundCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferRefundGetMutationKey() {
  return ['transfer', '/transfer/refund/get', 'POST'] as const
}

export function getPostTransferRefundGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.refund.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.refund.get.post>[0]
      options?: Parameters<typeof client.transfer.refund.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRefundGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.refund.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRefundGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.refund.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.refund.get.post>[0]
            options?: Parameters<typeof client.transfer.refund.get.post>[1]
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
    const mutationDefaults = getPostTransferRefundGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferRepaymentListMutationKey() {
  return ['transfer', '/transfer/repayment/list', 'POST'] as const
}

export function getPostTransferRepaymentListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.repayment.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.repayment.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.repayment.list.post>[0]
      options?: Parameters<typeof client.transfer.repayment.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRepaymentListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.repayment.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRepaymentList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.repayment.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.repayment.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.repayment.list.post>[0]
            options?: Parameters<typeof client.transfer.repayment.list.post>[1]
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
    const mutationDefaults = getPostTransferRepaymentListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferRepaymentReturnListMutationKey() {
  return ['transfer', '/transfer/repayment/return/list', 'POST'] as const
}

export function getPostTransferRepaymentReturnListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.repayment.return.list.post>[0]
      options?: Parameters<typeof client.transfer.repayment.return.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRepaymentReturnListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.repayment.return.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRepaymentReturnList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.repayment.return.list.post>[0]
            options?: Parameters<typeof client.transfer.repayment.return.list.post>[1]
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
    const mutationDefaults = getPostTransferRepaymentReturnListMutationOptions<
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

export function getPostTransferSweepGetMutationKey() {
  return ['transfer', '/transfer/sweep/get', 'POST'] as const
}

export function getPostTransferSweepGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.sweep.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.sweep.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.sweep.get.post>[0]
      options?: Parameters<typeof client.transfer.sweep.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferSweepGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.sweep.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferSweepGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.sweep.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.sweep.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.sweep.get.post>[0]
            options?: Parameters<typeof client.transfer.sweep.get.post>[1]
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
    const mutationDefaults = getPostTransferSweepGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransferSweepListMutationKey() {
  return ['transfer', '/transfer/sweep/list', 'POST'] as const
}

export function getPostTransferSweepListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.sweep.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.sweep.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.sweep.list.post>[0]
      options?: Parameters<typeof client.transfer.sweep.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferSweepListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.sweep.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferSweepList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.sweep.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transfer.sweep.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.sweep.list.post>[0]
            options?: Parameters<typeof client.transfer.sweep.list.post>[1]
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
    const mutationDefaults = getPostTransferSweepListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserCreateMutationKey() {
  return ['user', '/user/create', 'POST'] as const
}

export function getPostUserCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.create.post>[0]
      options?: Parameters<typeof client.user.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.create.post>[0]
            options?: Parameters<typeof client.user.create.post>[1]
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
    const mutationDefaults = getPostUserCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletCreateMutationKey() {
  return ['wallet', '/wallet/create', 'POST'] as const
}

export function getPostWalletCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wallet.create.post>[0]
      options?: Parameters<typeof client.wallet.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.wallet.create.post>[0]
            options?: Parameters<typeof client.wallet.create.post>[1]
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
    const mutationDefaults = getPostWalletCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletGetMutationKey() {
  return ['wallet', '/wallet/get', 'POST'] as const
}

export function getPostWalletGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wallet.get.post>[0]
      options?: Parameters<typeof client.wallet.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletGet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.wallet.get.post>[0]
            options?: Parameters<typeof client.wallet.get.post>[1]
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
    const mutationDefaults = getPostWalletGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletListMutationKey() {
  return ['wallet', '/wallet/list', 'POST'] as const
}

export function getPostWalletListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wallet.list.post>[0]
      options?: Parameters<typeof client.wallet.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletList<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.wallet.list.post>[0]
            options?: Parameters<typeof client.wallet.list.post>[1]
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
    const mutationDefaults = getPostWalletListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletTransactionExecuteMutationKey() {
  return ['wallet', '/wallet/transaction/execute', 'POST'] as const
}

export function getPostWalletTransactionExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wallet.transaction.execute.post>[0]
      options?: Parameters<typeof client.wallet.transaction.execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletTransactionExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.transaction.execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletTransactionExecute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wallet.transaction.execute.post>[0]
            options?: Parameters<typeof client.wallet.transaction.execute.post>[1]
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
    const mutationDefaults = getPostWalletTransactionExecuteMutationOptions<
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

export function getPostWalletTransactionGetMutationKey() {
  return ['wallet', '/wallet/transaction/get', 'POST'] as const
}

export function getPostWalletTransactionGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.transaction.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wallet.transaction.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wallet.transaction.get.post>[0]
      options?: Parameters<typeof client.wallet.transaction.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletTransactionGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.transaction.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletTransactionGet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.transaction.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wallet.transaction.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wallet.transaction.get.post>[0]
            options?: Parameters<typeof client.wallet.transaction.get.post>[1]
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
    const mutationDefaults = getPostWalletTransactionGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletTransactionListMutationKey() {
  return ['wallet', '/wallet/transaction/list', 'POST'] as const
}

export function getPostWalletTransactionListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.transaction.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wallet.transaction.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wallet.transaction.list.post>[0]
      options?: Parameters<typeof client.wallet.transaction.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletTransactionListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.transaction.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletTransactionList<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.transaction.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wallet.transaction.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wallet.transaction.list.post>[0]
            options?: Parameters<typeof client.wallet.transaction.list.post>[1]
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
    const mutationDefaults = getPostWalletTransactionListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWatchlistScreeningEntityCreateMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/create', 'POST'] as const
}

export function getPostWatchlistScreeningEntityCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.create.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityCreateMutationOptions<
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

export function getPostWatchlistScreeningEntityGetMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/get', 'POST'] as const
}

export function getPostWatchlistScreeningEntityGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.get.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityGetMutationOptions<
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

export function getPostWatchlistScreeningEntityHistoryListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/history/list', 'POST'] as const
}

export function getPostWatchlistScreeningEntityHistoryListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.history.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.history.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityHistoryListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.history.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityHistoryList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.history.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.history.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityHistoryListMutationOptions<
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

export function getPostWatchlistScreeningEntityHitListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/hit/list', 'POST'] as const
}

export function getPostWatchlistScreeningEntityHitListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityHitListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.hit.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityHitList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityHitListMutationOptions<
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

export function getPostWatchlistScreeningEntityListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/list', 'POST'] as const
}

export function getPostWatchlistScreeningEntityListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityListMutationOptions<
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

export function getPostWatchlistScreeningEntityProgramGetMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/program/get', 'POST'] as const
}

export function getPostWatchlistScreeningEntityProgramGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.program.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.program.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityProgramGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.program.get.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityProgramGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.program.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.program.get.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityProgramGetMutationOptions<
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

export function getPostWatchlistScreeningEntityProgramListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/program/list', 'POST'] as const
}

export function getPostWatchlistScreeningEntityProgramListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.program.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.program.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityProgramListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.program.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityProgramList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.program.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.program.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityProgramListMutationOptions<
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

export function getPostWatchlistScreeningEntityReviewCreateMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/review/create', 'POST'] as const
}

export function getPostWatchlistScreeningEntityReviewCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.review.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.review.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityReviewCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.review.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityReviewCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.review.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.review.create.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityReviewCreateMutationOptions<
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

export function getPostWatchlistScreeningEntityReviewListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/review/list', 'POST'] as const
}

export function getPostWatchlistScreeningEntityReviewListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.review.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.review.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityReviewListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.review.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityReviewList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.review.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.review.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityReviewListMutationOptions<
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

export function getPostWatchlistScreeningEntityUpdateMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/update', 'POST'] as const
}

export function getPostWatchlistScreeningEntityUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.entity.update.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningEntityUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.entity.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningEntityUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.entity.update.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.update.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningEntityUpdateMutationOptions<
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

export function getPostWatchlistScreeningIndividualCreateMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/create', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.create.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualCreateMutationOptions<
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

export function getPostWatchlistScreeningIndividualGetMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/get', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.get.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualGetMutationOptions<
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

export function getPostWatchlistScreeningIndividualHistoryListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/history/list', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualHistoryListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.history.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.history.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualHistoryListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.history.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualHistoryList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.history.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.history.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualHistoryListMutationOptions<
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

export function getPostWatchlistScreeningIndividualHitListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/hit/list', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualHitListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualHitListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.hit.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualHitList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualHitListMutationOptions<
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

export function getPostWatchlistScreeningIndividualListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/list', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualListMutationOptions<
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

export function getPostWatchlistScreeningIndividualProgramGetMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/program/get', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualProgramGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.program.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.program.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualProgramGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.program.get.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualProgramGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.program.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.program.get.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualProgramGetMutationOptions<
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

export function getPostWatchlistScreeningIndividualProgramListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/program/list', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualProgramListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.program.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.program.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualProgramListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.program.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualProgramList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.program.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.program.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualProgramListMutationOptions<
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

export function getPostWatchlistScreeningIndividualReviewCreateMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/review/create', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualReviewCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.review.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.review.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualReviewCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.review.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualReviewCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.review.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.review.create.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualReviewCreateMutationOptions<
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

export function getPostWatchlistScreeningIndividualReviewListMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/review/list', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualReviewListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.review.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.review.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualReviewListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.review.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualReviewList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.review.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.review.list.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualReviewListMutationOptions<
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

export function getPostWatchlistScreeningIndividualUpdateMutationKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/update', 'POST'] as const
}

export function getPostWatchlistScreeningIndividualUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.watchlist_screening.individual.update.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatchlistScreeningIndividualUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.watchlist_screening.individual.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatchlistScreeningIndividualUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.watchlist_screening.individual.update.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.update.post>[1]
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
    const mutationDefaults = getPostWatchlistScreeningIndividualUpdateMutationOptions<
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

export function getPostWebhookVerificationKeyGetMutationKey() {
  return ['webhook_verification_key', '/webhook_verification_key/get', 'POST'] as const
}

export function getPostWebhookVerificationKeyGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.webhook_verification_key.get.post>[0]
      options?: Parameters<typeof client.webhook_verification_key.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookVerificationKeyGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook_verification_key.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookVerificationKeyGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.webhook_verification_key.get.post>[0]
            options?: Parameters<typeof client.webhook_verification_key.get.post>[1]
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
    const mutationDefaults = getPostWebhookVerificationKeyGetMutationOptions<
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
