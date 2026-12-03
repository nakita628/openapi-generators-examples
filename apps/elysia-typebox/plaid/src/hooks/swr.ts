import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getBeaconKey() {
  return ['beacon'] as const
}

export function getBetaKey() {
  return ['beta'] as const
}

export function getBusinessVerificationKey() {
  return ['business_verification'] as const
}

export function getCashflowReportKey() {
  return ['cashflow_report'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getConsentKey() {
  return ['consent'] as const
}

export function getConsumerReportKey() {
  return ['consumer_report'] as const
}

export function getCraKey() {
  return ['cra'] as const
}

export function getCreditKey() {
  return ['credit'] as const
}

export function getDashboardUserKey() {
  return ['dashboard_user'] as const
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

export function getIdvClassicKey() {
  return ['idv_classic'] as const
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

export function getIssuesKey() {
  return ['issues'] as const
}

export function getItemKey() {
  return ['item'] as const
}

export function getItemsKey() {
  return ['items'] as const
}

export function getLiabilitiesKey() {
  return ['liabilities'] as const
}

export function getLinkKey() {
  return ['link'] as const
}

export function getNetworkKey() {
  return ['network'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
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

export function getProfileKey() {
  return ['profile'] as const
}

export function getProtectKey() {
  return ['protect'] as const
}

export function getSandboxKey() {
  return ['sandbox'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getSignalKey() {
  return ['signal'] as const
}

export function getStatementsKey() {
  return ['statements'] as const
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

export function getUserAccountKey() {
  return ['user_account'] as const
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

export function getPostAssetReportCreateKey() {
  return ['asset_report', '/asset_report/create', 'POST'] as const
}

export function usePostAssetReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asset_report.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.create.post>[0]
      options?: Parameters<typeof client.asset_report.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.asset_report.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.create.post>[0]
        options?: Parameters<typeof client.asset_report.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.create.post>[0]
            options?: Parameters<typeof client.asset_report.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportGetKey() {
  return ['asset_report', '/asset_report/get', 'POST'] as const
}

export function usePostAssetReportGet<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asset_report.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.get.post>[0]
      options?: Parameters<typeof client.asset_report.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.asset_report.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.get.post>[0]
        options?: Parameters<typeof client.asset_report.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.get.post>[0]
            options?: Parameters<typeof client.asset_report.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportPdfGetKey() {
  return ['asset_report', '/asset_report/pdf/get', 'POST'] as const
}

export function usePostAssetReportPdfGet<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.pdf.get.post>[0]
      options?: Parameters<typeof client.asset_report.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportPdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asset_report.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.pdf.get.post>[0]
        options?: Parameters<typeof client.asset_report.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.pdf.get.post>[0]
            options?: Parameters<typeof client.asset_report.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.pdf.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportRefreshKey() {
  return ['asset_report', '/asset_report/refresh', 'POST'] as const
}

export function usePostAssetReportRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asset_report.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.refresh.post>[0]
      options?: Parameters<typeof client.asset_report.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asset_report.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.refresh.post>[0]
        options?: Parameters<typeof client.asset_report.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.refresh.post>[0]
            options?: Parameters<typeof client.asset_report.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportFilterKey() {
  return ['asset_report', '/asset_report/filter', 'POST'] as const
}

export function usePostAssetReportFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.filter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asset_report.filter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.filter.post>[0]
      options?: Parameters<typeof client.asset_report.filter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.asset_report.filter.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.filter.post>[0]
        options?: Parameters<typeof client.asset_report.filter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.filter.post>[0]
            options?: Parameters<typeof client.asset_report.filter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.filter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportRemoveKey() {
  return ['asset_report', '/asset_report/remove', 'POST'] as const
}

export function usePostAssetReportRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.asset_report.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asset_report.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.remove.post>[0]
      options?: Parameters<typeof client.asset_report.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.asset_report.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.remove.post>[0]
        options?: Parameters<typeof client.asset_report.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.remove.post>[0]
            options?: Parameters<typeof client.asset_report.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportAuditCopyCreateKey() {
  return ['asset_report', '/asset_report/audit_copy/create', 'POST'] as const
}

export function usePostAssetReportAuditCopyCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.audit_copy.create.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportAuditCopyCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asset_report.audit_copy.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.audit_copy.create.post>[0]
        options?: Parameters<typeof client.asset_report.audit_copy.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.audit_copy.create.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.audit_copy.create.post(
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

export function getPostAssetReportAuditCopyGetKey() {
  return ['asset_report', '/asset_report/audit_copy/get', 'POST'] as const
}

export function usePostAssetReportAuditCopyGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.audit_copy.get.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportAuditCopyGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asset_report.audit_copy.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.audit_copy.get.post>[0]
        options?: Parameters<typeof client.asset_report.audit_copy.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.audit_copy.get.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.audit_copy.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetReportAuditCopyPdfGetKey() {
  return ['asset_report', '/asset_report/audit_copy/pdf/get', 'POST'] as const
}

export function usePostAssetReportAuditCopyPdfGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.pdf.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.pdf.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.audit_copy.pdf.get.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportAuditCopyPdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asset_report.audit_copy.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.audit_copy.pdf.get.post>[0]
        options?: Parameters<typeof client.asset_report.audit_copy.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.audit_copy.pdf.get.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.audit_copy.pdf.get.post(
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

export function getPostAssetReportAuditCopyRemoveKey() {
  return ['asset_report', '/asset_report/audit_copy/remove', 'POST'] as const
}

export function usePostAssetReportAuditCopyRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asset_report.audit_copy.remove.post>[0]
      options?: Parameters<typeof client.asset_report.audit_copy.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetReportAuditCopyRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asset_report.audit_copy.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asset_report.audit_copy.remove.post>[0]
        options?: Parameters<typeof client.asset_report.audit_copy.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asset_report.audit_copy.remove.post>[0]
            options?: Parameters<typeof client.asset_report.audit_copy.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asset_report.audit_copy.remove.post(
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

export function getPostCraMonitoringInsightsSubscribeKey() {
  return ['cra', '/cra/monitoring_insights/subscribe', 'POST'] as const
}

export function usePostCraMonitoringInsightsSubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.monitoring_insights.subscribe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.monitoring_insights.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.monitoring_insights.subscribe.post>[0]
      options?: Parameters<typeof client.cra.monitoring_insights.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraMonitoringInsightsSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.monitoring_insights.subscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.monitoring_insights.subscribe.post>[0]
        options?: Parameters<typeof client.cra.monitoring_insights.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.monitoring_insights.subscribe.post>[0]
            options?: Parameters<typeof client.cra.monitoring_insights.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.monitoring_insights.subscribe.post(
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

export function getPostCraMonitoringInsightsUnsubscribeKey() {
  return ['cra', '/cra/monitoring_insights/unsubscribe', 'POST'] as const
}

export function usePostCraMonitoringInsightsUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.monitoring_insights.unsubscribe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.monitoring_insights.unsubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.monitoring_insights.unsubscribe.post>[0]
      options?: Parameters<typeof client.cra.monitoring_insights.unsubscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraMonitoringInsightsUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.monitoring_insights.unsubscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.monitoring_insights.unsubscribe.post>[0]
        options?: Parameters<typeof client.cra.monitoring_insights.unsubscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.monitoring_insights.unsubscribe.post>[0]
            options?: Parameters<typeof client.cra.monitoring_insights.unsubscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.monitoring_insights.unsubscribe.post(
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

export function getPostCraMonitoringInsightsGetKey() {
  return ['cra', '/cra/monitoring_insights/get', 'POST'] as const
}

export function usePostCraMonitoringInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.monitoring_insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.monitoring_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.monitoring_insights.get.post>[0]
      options?: Parameters<typeof client.cra.monitoring_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraMonitoringInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.monitoring_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.monitoring_insights.get.post>[0]
        options?: Parameters<typeof client.cra.monitoring_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.monitoring_insights.get.post>[0]
            options?: Parameters<typeof client.cra.monitoring_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.monitoring_insights.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditAuditCopyTokenUpdateKey() {
  return ['credit', '/credit/audit_copy_token/update', 'POST'] as const
}

export function usePostCreditAuditCopyTokenUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.audit_copy_token.update.post>[0]
      options?: Parameters<typeof client.credit.audit_copy_token.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditAuditCopyTokenUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.audit_copy_token.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.audit_copy_token.update.post>[0]
        options?: Parameters<typeof client.credit.audit_copy_token.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.audit_copy_token.update.post>[0]
            options?: Parameters<typeof client.credit.audit_copy_token.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.audit_copy_token.update.post(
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

export function getPostCraPartnerInsightsGetKey() {
  return ['cra', '/cra/partner_insights/get', 'POST'] as const
}

export function usePostCraPartnerInsightsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.partner_insights.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.partner_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.partner_insights.get.post>[0]
      options?: Parameters<typeof client.cra.partner_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraPartnerInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.partner_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.partner_insights.get.post>[0]
        options?: Parameters<typeof client.cra.partner_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.partner_insights.get.post>[0]
            options?: Parameters<typeof client.cra.partner_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.partner_insights.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraCheckReportIncomeInsightsGetKey() {
  return ['cra', '/cra/check_report/income_insights/get', 'POST'] as const
}

export function usePostCraCheckReportIncomeInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.income_insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.income_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.income_insights.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.income_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportIncomeInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.income_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.income_insights.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.income_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.income_insights.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.income_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.income_insights.get.post(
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

export function getPostCraCheckReportBaseReportGetKey() {
  return ['cra', '/cra/check_report/base_report/get', 'POST'] as const
}

export function usePostCraCheckReportBaseReportGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.base_report.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.base_report.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.base_report.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.base_report.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportBaseReportGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.base_report.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.base_report.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.base_report.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.base_report.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.base_report.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.base_report.get.post(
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

export function getPostCraCheckReportPdfGetKey() {
  return ['cra', '/cra/check_report/pdf/get', 'POST'] as const
}

export function usePostCraCheckReportPdfGet<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.check_report.pdf.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.pdf.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.pdf.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportPdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.pdf.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.pdf.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.pdf.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraCheckReportCreateKey() {
  return ['cra', '/cra/check_report/create', 'POST'] as const
}

export function usePostCraCheckReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.check_report.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.create.post>[0]
      options?: Parameters<typeof client.cra.check_report.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.create.post>[0]
        options?: Parameters<typeof client.cra.check_report.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.create.post>[0]
            options?: Parameters<typeof client.cra.check_report.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraCheckReportPartnerInsightsGetKey() {
  return ['cra', '/cra/check_report/partner_insights/get', 'POST'] as const
}

export function usePostCraCheckReportPartnerInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.partner_insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.partner_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.partner_insights.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.partner_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportPartnerInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.partner_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.partner_insights.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.partner_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.partner_insights.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.partner_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.partner_insights.get.post(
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

export function getPostCraCheckReportCashflowInsightsGetKey() {
  return ['cra', '/cra/check_report/cashflow_insights/get', 'POST'] as const
}

export function usePostCraCheckReportCashflowInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.cashflow_insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.cashflow_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.cashflow_insights.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.cashflow_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportCashflowInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.cashflow_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.cashflow_insights.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.cashflow_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.cashflow_insights.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.cashflow_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.cashflow_insights.get.post(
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

export function getPostCraCheckReportLendScoreGetKey() {
  return ['cra', '/cra/check_report/lend_score/get', 'POST'] as const
}

export function usePostCraCheckReportLendScoreGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.lend_score.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.lend_score.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.lend_score.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.lend_score.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportLendScoreGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.lend_score.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.lend_score.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.lend_score.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.lend_score.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.lend_score.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.lend_score.get.post(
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

export function getPostCraCheckReportNetworkInsightsGetKey() {
  return ['cra', '/cra/check_report/network_insights/get', 'POST'] as const
}

export function usePostCraCheckReportNetworkInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.network_insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.network_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.network_insights.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.network_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportNetworkInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.network_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.network_insights.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.network_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.network_insights.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.network_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.network_insights.get.post(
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

export function getPostCraCheckReportVerificationGetKey() {
  return ['cra', '/cra/check_report/verification/get', 'POST'] as const
}

export function usePostCraCheckReportVerificationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.verification.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.verification.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.verification.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.verification.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportVerificationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.verification.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.verification.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.verification.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.verification.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.verification.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.verification.get.post(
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

export function getPostCraCheckReportVerificationPdfGetKey() {
  return ['cra', '/cra/check_report/verification/pdf/get', 'POST'] as const
}

export function usePostCraCheckReportVerificationPdfGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.check_report.verification.pdf.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.check_report.verification.pdf.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.check_report.verification.pdf.get.post>[0]
      options?: Parameters<typeof client.cra.check_report.verification.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCheckReportVerificationPdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.check_report.verification.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.check_report.verification.pdf.get.post>[0]
        options?: Parameters<typeof client.cra.check_report.verification.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.check_report.verification.pdf.get.post>[0]
            options?: Parameters<typeof client.cra.check_report.verification.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.check_report.verification.pdf.get.post(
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

export function getPostCraLoansApplicationsRegisterKey() {
  return ['cra', '/cra/loans/applications/register', 'POST'] as const
}

export function usePostCraLoansApplicationsRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.loans.applications.register.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.loans.applications.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.loans.applications.register.post>[0]
      options?: Parameters<typeof client.cra.loans.applications.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraLoansApplicationsRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.loans.applications.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.loans.applications.register.post>[0]
        options?: Parameters<typeof client.cra.loans.applications.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.loans.applications.register.post>[0]
            options?: Parameters<typeof client.cra.loans.applications.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.loans.applications.register.post(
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

export function getPostCraLoansRegisterKey() {
  return ['cra', '/cra/loans/register', 'POST'] as const
}

export function usePostCraLoansRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.loans.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cra.loans.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.loans.register.post>[0]
      options?: Parameters<typeof client.cra.loans.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraLoansRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cra.loans.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.loans.register.post>[0]
        options?: Parameters<typeof client.cra.loans.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.loans.register.post>[0]
            options?: Parameters<typeof client.cra.loans.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.loans.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraLoansUpdateKey() {
  return ['cra', '/cra/loans/update', 'POST'] as const
}

export function usePostCraLoansUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.loans.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cra.loans.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.loans.update.post>[0]
      options?: Parameters<typeof client.cra.loans.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraLoansUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cra.loans.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.loans.update.post>[0]
        options?: Parameters<typeof client.cra.loans.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.loans.update.post>[0]
            options?: Parameters<typeof client.cra.loans.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.loans.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraLoansUnregisterKey() {
  return ['cra', '/cra/loans/unregister', 'POST'] as const
}

export function usePostCraLoansUnregister<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.loans.unregister.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cra.loans.unregister.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.loans.unregister.post>[0]
      options?: Parameters<typeof client.cra.loans.unregister.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraLoansUnregisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.loans.unregister.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.loans.unregister.post>[0]
        options?: Parameters<typeof client.cra.loans.unregister.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.loans.unregister.post>[0]
            options?: Parameters<typeof client.cra.loans.unregister.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.loans.unregister.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraServicingSubscriptionCreateKey() {
  return ['cra', '/cra/servicing/subscription/create', 'POST'] as const
}

export function usePostCraServicingSubscriptionCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.servicing.subscription.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.servicing.subscription.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.servicing.subscription.create.post>[0]
      options?: Parameters<typeof client.cra.servicing.subscription.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraServicingSubscriptionCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.servicing.subscription.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.servicing.subscription.create.post>[0]
        options?: Parameters<typeof client.cra.servicing.subscription.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.servicing.subscription.create.post>[0]
            options?: Parameters<typeof client.cra.servicing.subscription.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.servicing.subscription.create.post(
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

export function getPostCraServicingSubscriptionDeleteKey() {
  return ['cra', '/cra/servicing/subscription/delete', 'POST'] as const
}

export function usePostCraServicingSubscriptionDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.servicing.subscription.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.servicing.subscription.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.servicing.subscription.delete.post>[0]
      options?: Parameters<typeof client.cra.servicing.subscription.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraServicingSubscriptionDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.servicing.subscription.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.servicing.subscription.delete.post>[0]
        options?: Parameters<typeof client.cra.servicing.subscription.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.servicing.subscription.delete.post>[0]
            options?: Parameters<typeof client.cra.servicing.subscription.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.servicing.subscription.delete.post(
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

export function getPostCraServicingSubscriptionGetKey() {
  return ['cra', '/cra/servicing/subscription/get', 'POST'] as const
}

export function usePostCraServicingSubscriptionGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.servicing.subscription.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.servicing.subscription.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.servicing.subscription.get.post>[0]
      options?: Parameters<typeof client.cra.servicing.subscription.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraServicingSubscriptionGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.servicing.subscription.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.servicing.subscription.get.post>[0]
        options?: Parameters<typeof client.cra.servicing.subscription.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.servicing.subscription.get.post>[0]
            options?: Parameters<typeof client.cra.servicing.subscription.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.servicing.subscription.get.post(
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

export function getPostCraServicingSubscriptionListKey() {
  return ['cra', '/cra/servicing/subscription/list', 'POST'] as const
}

export function usePostCraServicingSubscriptionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.servicing.subscription.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.servicing.subscription.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.servicing.subscription.list.post>[0]
      options?: Parameters<typeof client.cra.servicing.subscription.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraServicingSubscriptionListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.servicing.subscription.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.servicing.subscription.list.post>[0]
        options?: Parameters<typeof client.cra.servicing.subscription.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.servicing.subscription.list.post>[0]
            options?: Parameters<typeof client.cra.servicing.subscription.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.servicing.subscription.list.post(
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

export function getPostCraServicingSubscriptionUpdateKey() {
  return ['cra', '/cra/servicing/subscription/update', 'POST'] as const
}

export function usePostCraServicingSubscriptionUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.servicing.subscription.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.servicing.subscription.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.servicing.subscription.update.post>[0]
      options?: Parameters<typeof client.cra.servicing.subscription.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraServicingSubscriptionUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.servicing.subscription.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.servicing.subscription.update.post>[0]
        options?: Parameters<typeof client.cra.servicing.subscription.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.servicing.subscription.update.post>[0]
            options?: Parameters<typeof client.cra.servicing.subscription.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.servicing.subscription.update.post(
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

export function getPostCraReportCreateKey() {
  return ['cra', '/cra/report/create', 'POST'] as const
}

export function usePostCraReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.report.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cra.report.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.report.create.post>[0]
      options?: Parameters<typeof client.cra.report.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraReportCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cra.report.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.report.create.post>[0]
        options?: Parameters<typeof client.cra.report.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.report.create.post>[0]
            options?: Parameters<typeof client.cra.report.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.report.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraReportGetKey() {
  return ['cra', '/cra/report/get', 'POST'] as const
}

export function usePostCraReportGet<
  TError = Exclude<Awaited<ReturnType<typeof client.cra.report.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cra.report.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.report.get.post>[0]
      options?: Parameters<typeof client.cra.report.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraReportGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cra.report.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.report.get.post>[0]
        options?: Parameters<typeof client.cra.report.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.report.get.post>[0]
            options?: Parameters<typeof client.cra.report.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.report.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCraCreditProfileReportGetKey() {
  return ['cra', '/cra/credit_profile/report/get', 'POST'] as const
}

export function usePostCraCreditProfileReportGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cra.credit_profile.report.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cra.credit_profile.report.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cra.credit_profile.report.get.post>[0]
      options?: Parameters<typeof client.cra.credit_profile.report.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCraCreditProfileReportGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cra.credit_profile.report.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cra.credit_profile.report.get.post>[0]
        options?: Parameters<typeof client.cra.credit_profile.report.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cra.credit_profile.report.get.post>[0]
            options?: Parameters<typeof client.cra.credit_profile.report.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cra.credit_profile.report.get.post(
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

export function getPostConsumerReportPdfGetKey() {
  return ['consumer_report', '/consumer_report/pdf/get', 'POST'] as const
}

export function usePostConsumerReportPdfGet<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer_report.pdf.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer_report.pdf.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.consumer_report.pdf.get.post>[0]
      options?: Parameters<typeof client.consumer_report.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumerReportPdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.consumer_report.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.consumer_report.pdf.get.post>[0]
        options?: Parameters<typeof client.consumer_report.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.consumer_report.pdf.get.post>[0]
            options?: Parameters<typeof client.consumer_report.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer_report.pdf.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthTokenKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.token.post>[0]
        options?: Parameters<typeof client.oauth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthIntrospectKey() {
  return ['oauth', '/oauth/introspect', 'POST'] as const
}

export function usePostOauthIntrospect<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.introspect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.introspect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.introspect.post>[0]
      options?: Parameters<typeof client.oauth.introspect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthIntrospectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.introspect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.introspect.post>[0]
        options?: Parameters<typeof client.oauth.introspect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.introspect.post>[0]
            options?: Parameters<typeof client.oauth.introspect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.introspect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthRevokeKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.revoke.post>[0]
        options?: Parameters<typeof client.oauth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.revoke.post>[0]
            options?: Parameters<typeof client.oauth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStatementsListKey() {
  return ['statements', '/statements/list', 'POST'] as const
}

export function usePostStatementsList<
  TError = Exclude<Awaited<ReturnType<typeof client.statements.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.statements.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.statements.list.post>[0]
      options?: Parameters<typeof client.statements.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatementsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.statements.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.statements.list.post>[0]
        options?: Parameters<typeof client.statements.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.statements.list.post>[0]
            options?: Parameters<typeof client.statements.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.statements.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStatementsDownloadKey() {
  return ['statements', '/statements/download', 'POST'] as const
}

export function usePostStatementsDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.statements.download.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.statements.download.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.statements.download.post>[0]
      options?: Parameters<typeof client.statements.download.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatementsDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.statements.download.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.statements.download.post>[0]
        options?: Parameters<typeof client.statements.download.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.statements.download.post>[0]
            options?: Parameters<typeof client.statements.download.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.statements.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStatementsRefreshKey() {
  return ['statements', '/statements/refresh', 'POST'] as const
}

export function usePostStatementsRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.statements.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.statements.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.statements.refresh.post>[0]
      options?: Parameters<typeof client.statements.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatementsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.statements.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.statements.refresh.post>[0]
        options?: Parameters<typeof client.statements.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.statements.refresh.post>[0]
            options?: Parameters<typeof client.statements.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.statements.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsentEventsGetKey() {
  return ['consent', '/consent/events/get', 'POST'] as const
}

export function usePostConsentEventsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.consent.events.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.consent.events.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.consent.events.get.post>[0]
      options?: Parameters<typeof client.consent.events.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsentEventsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.consent.events.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.consent.events.get.post>[0]
        options?: Parameters<typeof client.consent.events.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.consent.events.get.post>[0]
            options?: Parameters<typeof client.consent.events.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.consent.events.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemActivityListKey() {
  return ['item', '/item/activity/list', 'POST'] as const
}

export function usePostItemActivityList<
  TError = Exclude<Awaited<ReturnType<typeof client.item.activity.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item.activity.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.activity.list.post>[0]
      options?: Parameters<typeof client.item.activity.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemActivityListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item.activity.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.activity.list.post>[0]
        options?: Parameters<typeof client.item.activity.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.activity.list.post>[0]
            options?: Parameters<typeof client.item.activity.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.activity.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemApplicationListKey() {
  return ['item', '/item/application/list', 'POST'] as const
}

export function usePostItemApplicationList<
  TError = Exclude<Awaited<ReturnType<typeof client.item.application.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item.application.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.application.list.post>[0]
      options?: Parameters<typeof client.item.application.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemApplicationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.application.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.application.list.post>[0]
        options?: Parameters<typeof client.item.application.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.application.list.post>[0]
            options?: Parameters<typeof client.item.application.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.application.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemApplicationUnlinkKey() {
  return ['item', '/item/application/unlink', 'POST'] as const
}

export function usePostItemApplicationUnlink<
  TError = Exclude<Awaited<ReturnType<typeof client.item.application.unlink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.item.application.unlink.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.application.unlink.post>[0]
      options?: Parameters<typeof client.item.application.unlink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemApplicationUnlinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.application.unlink.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.application.unlink.post>[0]
        options?: Parameters<typeof client.item.application.unlink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.application.unlink.post>[0]
            options?: Parameters<typeof client.item.application.unlink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.application.unlink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemApplicationScopesUpdateKey() {
  return ['item', '/item/application/scopes/update', 'POST'] as const
}

export function usePostItemApplicationScopesUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.application.scopes.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.item.application.scopes.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.application.scopes.update.post>[0]
      options?: Parameters<typeof client.item.application.scopes.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemApplicationScopesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.application.scopes.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.application.scopes.update.post>[0]
        options?: Parameters<typeof client.item.application.scopes.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.application.scopes.update.post>[0]
            options?: Parameters<typeof client.item.application.scopes.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.application.scopes.update.post(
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

export function getPostApplicationGetKey() {
  return ['application', '/application/get', 'POST'] as const
}

export function usePostApplicationGet<
  TError = Exclude<Awaited<ReturnType<typeof client.application.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.application.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.application.get.post>[0]
      options?: Parameters<typeof client.application.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApplicationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.application.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.application.get.post>[0]
        options?: Parameters<typeof client.application.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.application.get.post>[0]
            options?: Parameters<typeof client.application.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.application.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemGetKey() {
  return ['item', '/item/get', 'POST'] as const
}

export function usePostItemGet<
  TError = Exclude<Awaited<ReturnType<typeof client.item.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.get.post>[0]
      options?: Parameters<typeof client.item.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.get.post>[0]
        options?: Parameters<typeof client.item.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.get.post>[0]
            options?: Parameters<typeof client.item.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserAccountSessionGetKey() {
  return ['user_account', '/user_account/session/get', 'POST'] as const
}

export function usePostUserAccountSessionGet<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.session.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.session.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_account.session.get.post>[0]
      options?: Parameters<typeof client.user_account.session.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserAccountSessionGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user_account.session.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_account.session.get.post>[0]
        options?: Parameters<typeof client.user_account.session.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_account.session.get.post>[0]
            options?: Parameters<typeof client.user_account.session.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_account.session.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserAccountSessionEventSendKey() {
  return ['user_account', '/user_account/session/event/send', 'POST'] as const
}

export function usePostUserAccountSessionEventSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.session.event.send.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.session.event.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_account.session.event.send.post>[0]
      options?: Parameters<typeof client.user_account.session.event.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserAccountSessionEventSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user_account.session.event.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_account.session.event.send.post>[0]
        options?: Parameters<typeof client.user_account.session.event.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_account.session.event.send.post>[0]
            options?: Parameters<typeof client.user_account.session.event.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_account.session.event.send.post(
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

export function getPostProfileNetworkStatusGetKey() {
  return ['profile', '/profile/network_status/get', 'POST'] as const
}

export function usePostProfileNetworkStatusGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.profile.network_status.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.profile.network_status.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.profile.network_status.get.post>[0]
      options?: Parameters<typeof client.profile.network_status.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfileNetworkStatusGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.profile.network_status.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.profile.network_status.get.post>[0]
        options?: Parameters<typeof client.profile.network_status.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.profile.network_status.get.post>[0]
            options?: Parameters<typeof client.profile.network_status.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.profile.network_status.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworkStatusGetKey() {
  return ['network', '/network/status/get', 'POST'] as const
}

export function usePostNetworkStatusGet<
  TError = Exclude<Awaited<ReturnType<typeof client.network.status.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.network.status.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.network.status.get.post>[0]
      options?: Parameters<typeof client.network.status.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworkStatusGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.network.status.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.network.status.get.post>[0]
        options?: Parameters<typeof client.network.status.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.network.status.get.post>[0]
            options?: Parameters<typeof client.network.status.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.network.status.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthGetKey() {
  return ['auth', '/auth/get', 'POST'] as const
}

export function usePostAuthGet<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.get.post>[0]
      options?: Parameters<typeof client.auth.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.get.post>[0]
        options?: Parameters<typeof client.auth.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.get.post>[0]
            options?: Parameters<typeof client.auth.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthVerifyKey() {
  return ['auth', '/auth/verify', 'POST'] as const
}

export function usePostAuthVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.verify.post>[0]
      options?: Parameters<typeof client.auth.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.verify.post>[0]
        options?: Parameters<typeof client.auth.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.verify.post>[0]
            options?: Parameters<typeof client.auth.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionsGetKey() {
  return ['transactions', '/transactions/get', 'POST'] as const
}

export function usePostTransactionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.get.post>[0]
      options?: Parameters<typeof client.transactions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transactions.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.get.post>[0]
        options?: Parameters<typeof client.transactions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.get.post>[0]
            options?: Parameters<typeof client.transactions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionsRefreshKey() {
  return ['transactions', '/transactions/refresh', 'POST'] as const
}

export function usePostTransactionsRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.refresh.post>[0]
      options?: Parameters<typeof client.transactions.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactions.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.refresh.post>[0]
        options?: Parameters<typeof client.transactions.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.refresh.post>[0]
            options?: Parameters<typeof client.transactions.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxTransactionsCreateKey() {
  return ['sandbox', '/sandbox/transactions/create', 'POST'] as const
}

export function usePostSandboxTransactionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transactions.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transactions.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transactions.create.post>[0]
      options?: Parameters<typeof client.sandbox.transactions.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransactionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transactions.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transactions.create.post>[0]
        options?: Parameters<typeof client.sandbox.transactions.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transactions.create.post>[0]
            options?: Parameters<typeof client.sandbox.transactions.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transactions.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCashflowReportRefreshKey() {
  return ['cashflow_report', '/cashflow_report/refresh', 'POST'] as const
}

export function usePostCashflowReportRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.cashflow_report.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cashflow_report.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cashflow_report.refresh.post>[0]
      options?: Parameters<typeof client.cashflow_report.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCashflowReportRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cashflow_report.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cashflow_report.refresh.post>[0]
        options?: Parameters<typeof client.cashflow_report.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cashflow_report.refresh.post>[0]
            options?: Parameters<typeof client.cashflow_report.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cashflow_report.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCashflowReportGetKey() {
  return ['cashflow_report', '/cashflow_report/get', 'POST'] as const
}

export function usePostCashflowReportGet<
  TError = Exclude<Awaited<ReturnType<typeof client.cashflow_report.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cashflow_report.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cashflow_report.get.post>[0]
      options?: Parameters<typeof client.cashflow_report.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCashflowReportGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cashflow_report.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cashflow_report.get.post>[0]
        options?: Parameters<typeof client.cashflow_report.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cashflow_report.get.post>[0]
            options?: Parameters<typeof client.cashflow_report.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cashflow_report.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCashflowReportTransactionsGetKey() {
  return ['cashflow_report', '/cashflow_report/transactions/get', 'POST'] as const
}

export function usePostCashflowReportTransactionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cashflow_report.transactions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cashflow_report.transactions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cashflow_report.transactions.get.post>[0]
      options?: Parameters<typeof client.cashflow_report.transactions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCashflowReportTransactionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cashflow_report.transactions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cashflow_report.transactions.get.post>[0]
        options?: Parameters<typeof client.cashflow_report.transactions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cashflow_report.transactions.get.post>[0]
            options?: Parameters<typeof client.cashflow_report.transactions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cashflow_report.transactions.get.post(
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

export function getPostCashflowReportInsightsGetKey() {
  return ['cashflow_report', '/cashflow_report/insights/get', 'POST'] as const
}

export function usePostCashflowReportInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.cashflow_report.insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cashflow_report.insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cashflow_report.insights.get.post>[0]
      options?: Parameters<typeof client.cashflow_report.insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCashflowReportInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cashflow_report.insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cashflow_report.insights.get.post>[0]
        options?: Parameters<typeof client.cashflow_report.insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cashflow_report.insights.get.post>[0]
            options?: Parameters<typeof client.cashflow_report.insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cashflow_report.insights.get.post(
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

export function getPostTransactionsRecurringGetKey() {
  return ['transactions', '/transactions/recurring/get', 'POST'] as const
}

export function usePostTransactionsRecurringGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.recurring.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactions.recurring.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.recurring.get.post>[0]
      options?: Parameters<typeof client.transactions.recurring.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsRecurringGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactions.recurring.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.recurring.get.post>[0]
        options?: Parameters<typeof client.transactions.recurring.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.recurring.get.post>[0]
            options?: Parameters<typeof client.transactions.recurring.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.recurring.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionsSyncKey() {
  return ['transactions', '/transactions/sync', 'POST'] as const
}

export function usePostTransactionsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.sync.post>[0]
      options?: Parameters<typeof client.transactions.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transactions.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.sync.post>[0]
        options?: Parameters<typeof client.transactions.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.sync.post>[0]
            options?: Parameters<typeof client.transactions.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionsEnrichKey() {
  return ['transactions', '/transactions/enrich', 'POST'] as const
}

export function usePostTransactionsEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.enrich.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.enrich.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactions.enrich.post>[0]
      options?: Parameters<typeof client.transactions.enrich.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionsEnrichKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transactions.enrich.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactions.enrich.post>[0]
        options?: Parameters<typeof client.transactions.enrich.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactions.enrich.post>[0]
            options?: Parameters<typeof client.transactions.enrich.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactions.enrich.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserTransactionsRefreshKey() {
  return ['user', '/user/transactions/refresh', 'POST'] as const
}

export function usePostUserTransactionsRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.transactions.refresh.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.transactions.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.transactions.refresh.post>[0]
      options?: Parameters<typeof client.user.transactions.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserTransactionsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.transactions.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.transactions.refresh.post>[0]
        options?: Parameters<typeof client.user.transactions.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.transactions.refresh.post>[0]
            options?: Parameters<typeof client.user.transactions.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.transactions.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserFinancialDataRefreshKey() {
  return ['user', '/user/financial_data/refresh', 'POST'] as const
}

export function usePostUserFinancialDataRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.financial_data.refresh.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.financial_data.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.financial_data.refresh.post>[0]
      options?: Parameters<typeof client.user.financial_data.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserFinancialDataRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.financial_data.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.financial_data.refresh.post>[0]
        options?: Parameters<typeof client.user.financial_data.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.financial_data.refresh.post>[0]
            options?: Parameters<typeof client.user.financial_data.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.financial_data.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInstitutionsGetKey() {
  return ['institutions', '/institutions/get', 'POST'] as const
}

export function usePostInstitutionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.institutions.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.institutions.get.post>[0]
      options?: Parameters<typeof client.institutions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstitutionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.institutions.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.institutions.get.post>[0]
        options?: Parameters<typeof client.institutions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.institutions.get.post>[0]
            options?: Parameters<typeof client.institutions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.institutions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInstitutionsSearchKey() {
  return ['institutions', '/institutions/search', 'POST'] as const
}

export function usePostInstitutionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.institutions.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.institutions.search.post>[0]
      options?: Parameters<typeof client.institutions.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstitutionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.institutions.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.institutions.search.post>[0]
        options?: Parameters<typeof client.institutions.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.institutions.search.post>[0]
            options?: Parameters<typeof client.institutions.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.institutions.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInstitutionsGetByIdKey() {
  return ['institutions', '/institutions/get_by_id', 'POST'] as const
}

export function usePostInstitutionsGetById<
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get_by_id.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.institutions.get_by_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.institutions.get_by_id.post>[0]
      options?: Parameters<typeof client.institutions.get_by_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstitutionsGetByIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.institutions.get_by_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.institutions.get_by_id.post>[0]
        options?: Parameters<typeof client.institutions.get_by_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.institutions.get_by_id.post>[0]
            options?: Parameters<typeof client.institutions.get_by_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.institutions.get_by_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemRemoveKey() {
  return ['item', '/item/remove', 'POST'] as const
}

export function usePostItemRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.item.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.remove.post>[0]
      options?: Parameters<typeof client.item.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.remove.post>[0]
        options?: Parameters<typeof client.item.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.remove.post>[0]
            options?: Parameters<typeof client.item.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemProductsTerminateKey() {
  return ['item', '/item/products/terminate', 'POST'] as const
}

export function usePostItemProductsTerminate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.products.terminate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.item.products.terminate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.products.terminate.post>[0]
      options?: Parameters<typeof client.item.products.terminate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemProductsTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.products.terminate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.products.terminate.post>[0]
        options?: Parameters<typeof client.item.products.terminate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.products.terminate.post>[0]
            options?: Parameters<typeof client.item.products.terminate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.products.terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsGetKey() {
  return ['accounts', '/accounts/get', 'POST'] as const
}

export function usePostAccountsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.get.post>[0]
      options?: Parameters<typeof client.accounts.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.get.post>[0]
        options?: Parameters<typeof client.accounts.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.get.post>[0]
            options?: Parameters<typeof client.accounts.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCategoriesGetKey() {
  return ['categories', '/categories/get', 'POST'] as const
}

export function usePostCategoriesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.categories.get.post>[0]
      options?: Parameters<typeof client.categories.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoriesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.categories.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.categories.get.post>[0]
        options?: Parameters<typeof client.categories.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.categories.get.post>[0]
            options?: Parameters<typeof client.categories.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.categories.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxProcessorTokenCreateKey() {
  return ['sandbox', '/sandbox/processor_token/create', 'POST'] as const
}

export function usePostSandboxProcessorTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.processor_token.create.post>[0]
      options?: Parameters<typeof client.sandbox.processor_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxProcessorTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.processor_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.processor_token.create.post>[0]
        options?: Parameters<typeof client.sandbox.processor_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.processor_token.create.post>[0]
            options?: Parameters<typeof client.sandbox.processor_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.processor_token.create.post(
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

export function getPostSandboxPublicTokenCreateKey() {
  return ['sandbox', '/sandbox/public_token/create', 'POST'] as const
}

export function usePostSandboxPublicTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.public_token.create.post>[0]
      options?: Parameters<typeof client.sandbox.public_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxPublicTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.public_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.public_token.create.post>[0]
        options?: Parameters<typeof client.sandbox.public_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.public_token.create.post>[0]
            options?: Parameters<typeof client.sandbox.public_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.public_token.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxItemFireWebhookKey() {
  return ['sandbox', '/sandbox/item/fire_webhook', 'POST'] as const
}

export function usePostSandboxItemFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.item.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.item.fire_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxItemFireWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.item.fire_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.item.fire_webhook.post>[0]
        options?: Parameters<typeof client.sandbox.item.fire_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.item.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.item.fire_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.item.fire_webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxUserFireWebhookKey() {
  return ['sandbox', '/sandbox/user/fire_webhook', 'POST'] as const
}

export function usePostSandboxUserFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.user.fire_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.user.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.user.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.user.fire_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxUserFireWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.user.fire_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.user.fire_webhook.post>[0]
        options?: Parameters<typeof client.sandbox.user.fire_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.user.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.user.fire_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.user.fire_webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsBalanceGetKey() {
  return ['accounts', '/accounts/balance/get', 'POST'] as const
}

export function usePostAccountsBalanceGet<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.balance.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.balance.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.balance.get.post>[0]
      options?: Parameters<typeof client.accounts.balance.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsBalanceGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounts.balance.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.balance.get.post>[0]
        options?: Parameters<typeof client.accounts.balance.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.balance.get.post>[0]
            options?: Parameters<typeof client.accounts.balance.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.balance.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityGetKey() {
  return ['identity', '/identity/get', 'POST'] as const
}

export function usePostIdentityGet<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.identity.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity.get.post>[0]
      options?: Parameters<typeof client.identity.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.identity.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity.get.post>[0]
        options?: Parameters<typeof client.identity.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity.get.post>[0]
            options?: Parameters<typeof client.identity.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityDocumentsUploadsGetKey() {
  return ['identity', '/identity/documents/uploads/get', 'POST'] as const
}

export function usePostIdentityDocumentsUploadsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity.documents.uploads.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.identity.documents.uploads.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity.documents.uploads.get.post>[0]
      options?: Parameters<typeof client.identity.documents.uploads.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityDocumentsUploadsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.identity.documents.uploads.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity.documents.uploads.get.post>[0]
        options?: Parameters<typeof client.identity.documents.uploads.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity.documents.uploads.get.post>[0]
            options?: Parameters<typeof client.identity.documents.uploads.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity.documents.uploads.get.post(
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

export function getPostIdentityMatchKey() {
  return ['identity', '/identity/match', 'POST'] as const
}

export function usePostIdentityMatch<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.match.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.identity.match.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity.match.post>[0]
      options?: Parameters<typeof client.identity.match.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.identity.match.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity.match.post>[0]
        options?: Parameters<typeof client.identity.match.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity.match.post>[0]
            options?: Parameters<typeof client.identity.match.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity.match.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityMatchListKey() {
  return ['identity', '/identity/match/list', 'POST'] as const
}

export function usePostIdentityMatchList<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.match.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.identity.match.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity.match.list.post>[0]
      options?: Parameters<typeof client.identity.match.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityMatchListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.identity.match.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity.match.list.post>[0]
        options?: Parameters<typeof client.identity.match.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity.match.list.post>[0]
            options?: Parameters<typeof client.identity.match.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity.match.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityRefreshKey() {
  return ['identity', '/identity/refresh', 'POST'] as const
}

export function usePostIdentityRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.identity.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity.refresh.post>[0]
      options?: Parameters<typeof client.identity.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.identity.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity.refresh.post>[0]
        options?: Parameters<typeof client.identity.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity.refresh.post>[0]
            options?: Parameters<typeof client.identity.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDashboardUserGetKey() {
  return ['dashboard_user', '/dashboard_user/get', 'POST'] as const
}

export function usePostDashboardUserGet<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard_user.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dashboard_user.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dashboard_user.get.post>[0]
      options?: Parameters<typeof client.dashboard_user.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardUserGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dashboard_user.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dashboard_user.get.post>[0]
        options?: Parameters<typeof client.dashboard_user.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dashboard_user.get.post>[0]
            options?: Parameters<typeof client.dashboard_user.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboard_user.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDashboardUserListKey() {
  return ['dashboard_user', '/dashboard_user/list', 'POST'] as const
}

export function usePostDashboardUserList<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard_user.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dashboard_user.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dashboard_user.list.post>[0]
      options?: Parameters<typeof client.dashboard_user.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardUserListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dashboard_user.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dashboard_user.list.post>[0]
        options?: Parameters<typeof client.dashboard_user.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dashboard_user.list.post>[0]
            options?: Parameters<typeof client.dashboard_user.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboard_user.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityVerificationCreateKey() {
  return ['identity_verification', '/identity_verification/create', 'POST'] as const
}

export function usePostIdentityVerificationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity_verification.create.post>[0]
      options?: Parameters<typeof client.identity_verification.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityVerificationCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.identity_verification.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity_verification.create.post>[0]
        options?: Parameters<typeof client.identity_verification.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity_verification.create.post>[0]
            options?: Parameters<typeof client.identity_verification.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity_verification.create.post(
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

export function getPostIdentityVerificationGetKey() {
  return ['identity_verification', '/identity_verification/get', 'POST'] as const
}

export function usePostIdentityVerificationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity_verification.get.post>[0]
      options?: Parameters<typeof client.identity_verification.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityVerificationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.identity_verification.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity_verification.get.post>[0]
        options?: Parameters<typeof client.identity_verification.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity_verification.get.post>[0]
            options?: Parameters<typeof client.identity_verification.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity_verification.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityVerificationListKey() {
  return ['identity_verification', '/identity_verification/list', 'POST'] as const
}

export function usePostIdentityVerificationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity_verification.list.post>[0]
      options?: Parameters<typeof client.identity_verification.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityVerificationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.identity_verification.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity_verification.list.post>[0]
        options?: Parameters<typeof client.identity_verification.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity_verification.list.post>[0]
            options?: Parameters<typeof client.identity_verification.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity_verification.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityVerificationRetryKey() {
  return ['identity_verification', '/identity_verification/retry', 'POST'] as const
}

export function usePostIdentityVerificationRetry<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.retry.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.retry.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity_verification.retry.post>[0]
      options?: Parameters<typeof client.identity_verification.retry.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityVerificationRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.identity_verification.retry.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity_verification.retry.post>[0]
        options?: Parameters<typeof client.identity_verification.retry.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity_verification.retry.post>[0]
            options?: Parameters<typeof client.identity_verification.retry.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity_verification.retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWatchlistScreeningEntityCreateKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/create', 'POST'] as const
}

export function usePostWatchlistScreeningEntityCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.create.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.create.post(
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

export function getPostWatchlistScreeningEntityGetKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/get', 'POST'] as const
}

export function usePostWatchlistScreeningEntityGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.get.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.get.post(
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

export function getPostWatchlistScreeningEntityHistoryListKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/history/list', 'POST'] as const
}

export function usePostWatchlistScreeningEntityHistoryList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.history.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.history.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityHistoryListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.history.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.history.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.history.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.history.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.history.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.history.list.post(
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

export function getPostWatchlistScreeningEntityHitListKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/hit/list', 'POST'] as const
}

export function usePostWatchlistScreeningEntityHitList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityHitListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.hit.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.hit.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.hit.list.post(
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

export function getPostWatchlistScreeningEntityListKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/list', 'POST'] as const
}

export function usePostWatchlistScreeningEntityList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.list.post(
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

export function getPostWatchlistScreeningEntityProgramGetKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/program/get', 'POST'] as const
}

export function usePostWatchlistScreeningEntityProgramGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.program.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.program.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityProgramGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.program.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.program.get.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.program.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.program.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.program.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.program.get.post(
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

export function getPostWatchlistScreeningEntityProgramListKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/program/list', 'POST'] as const
}

export function usePostWatchlistScreeningEntityProgramList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.program.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.program.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityProgramListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.program.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.program.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.program.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.program.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.program.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.program.list.post(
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

export function getPostWatchlistScreeningEntityReviewCreateKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/review/create', 'POST'] as const
}

export function usePostWatchlistScreeningEntityReviewCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.review.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.review.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityReviewCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.review.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.review.create.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.review.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.review.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.review.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.review.create.post(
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

export function getPostWatchlistScreeningEntityReviewListKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/review/list', 'POST'] as const
}

export function usePostWatchlistScreeningEntityReviewList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.review.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.review.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityReviewListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.review.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.review.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.review.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.review.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.review.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.review.list.post(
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

export function getPostWatchlistScreeningEntityUpdateKey() {
  return ['watchlist_screening', '/watchlist_screening/entity/update', 'POST'] as const
}

export function usePostWatchlistScreeningEntityUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.entity.update.post>[0]
      options?: Parameters<typeof client.watchlist_screening.entity.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningEntityUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.entity.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.entity.update.post>[0]
        options?: Parameters<typeof client.watchlist_screening.entity.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.entity.update.post>[0]
            options?: Parameters<typeof client.watchlist_screening.entity.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.entity.update.post(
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

export function getPostWatchlistScreeningIndividualCreateKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/create', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.create.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.create.post(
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

export function getPostWatchlistScreeningIndividualGetKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/get', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.get.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.get.post(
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

export function getPostWatchlistScreeningIndividualHistoryListKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/history/list', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualHistoryList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.history.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.history.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualHistoryListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.history.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.history.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.history.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.history.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.history.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.history.list.post(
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

export function getPostWatchlistScreeningIndividualHitListKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/hit/list', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualHitList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualHitListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.hit.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.hit.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.hit.list.post(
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

export function getPostWatchlistScreeningIndividualListKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/list', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.list.post(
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

export function getPostWatchlistScreeningIndividualProgramGetKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/program/get', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualProgramGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.program.get.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.program.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualProgramGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.program.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.program.get.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.program.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.program.get.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.program.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.program.get.post(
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

export function getPostWatchlistScreeningIndividualProgramListKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/program/list', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualProgramList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.program.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.program.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualProgramListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.program.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.program.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.program.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.program.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.program.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.program.list.post(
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

export function getPostWatchlistScreeningIndividualReviewCreateKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/review/create', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualReviewCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.review.create.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.review.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualReviewCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.review.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.review.create.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.review.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.review.create.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.review.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.review.create.post(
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

export function getPostWatchlistScreeningIndividualReviewListKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/review/list', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualReviewList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.review.list.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.review.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualReviewListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.review.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.review.list.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.review.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.review.list.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.review.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.review.list.post(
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

export function getPostWatchlistScreeningIndividualUpdateKey() {
  return ['watchlist_screening', '/watchlist_screening/individual/update', 'POST'] as const
}

export function usePostWatchlistScreeningIndividualUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.watchlist_screening.individual.update.post>[0]
      options?: Parameters<typeof client.watchlist_screening.individual.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatchlistScreeningIndividualUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.watchlist_screening.individual.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.watchlist_screening.individual.update.post>[0]
        options?: Parameters<typeof client.watchlist_screening.individual.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.watchlist_screening.individual.update.post>[0]
            options?: Parameters<typeof client.watchlist_screening.individual.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.watchlist_screening.individual.update.post(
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

export function getPostBeaconAccountRiskV1EvaluateKey() {
  return ['beacon', '/beacon/account_risk/v1/evaluate', 'POST'] as const
}

export function usePostBeaconAccountRiskV1Evaluate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beacon.account_risk.v1.evaluate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beacon.account_risk.v1.evaluate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.account_risk.v1.evaluate.post>[0]
      options?: Parameters<typeof client.beacon.account_risk.v1.evaluate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconAccountRiskV1EvaluateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.account_risk.v1.evaluate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.account_risk.v1.evaluate.post>[0]
        options?: Parameters<typeof client.beacon.account_risk.v1.evaluate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.account_risk.v1.evaluate.post>[0]
            options?: Parameters<typeof client.beacon.account_risk.v1.evaluate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.account_risk.v1.evaluate.post(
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

export function getPostBeaconUserCreateKey() {
  return ['beacon', '/beacon/user/create', 'POST'] as const
}

export function usePostBeaconUserCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.user.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.user.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.user.create.post>[0]
      options?: Parameters<typeof client.beacon.user.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconUserCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beacon.user.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.user.create.post>[0]
        options?: Parameters<typeof client.beacon.user.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.user.create.post>[0]
            options?: Parameters<typeof client.beacon.user.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.user.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconUserGetKey() {
  return ['beacon', '/beacon/user/get', 'POST'] as const
}

export function usePostBeaconUserGet<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.user.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.user.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.user.get.post>[0]
      options?: Parameters<typeof client.beacon.user.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconUserGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beacon.user.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.user.get.post>[0]
        options?: Parameters<typeof client.beacon.user.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.user.get.post>[0]
            options?: Parameters<typeof client.beacon.user.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.user.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconUserReviewKey() {
  return ['beacon', '/beacon/user/review', 'POST'] as const
}

export function usePostBeaconUserReview<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.user.review.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.user.review.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.user.review.post>[0]
      options?: Parameters<typeof client.beacon.user.review.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconUserReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beacon.user.review.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.user.review.post>[0]
        options?: Parameters<typeof client.beacon.user.review.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.user.review.post>[0]
            options?: Parameters<typeof client.beacon.user.review.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.user.review.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconReportCreateKey() {
  return ['beacon', '/beacon/report/create', 'POST'] as const
}

export function usePostBeaconReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.report.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.report.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.report.create.post>[0]
      options?: Parameters<typeof client.beacon.report.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconReportCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.report.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.report.create.post>[0]
        options?: Parameters<typeof client.beacon.report.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.report.create.post>[0]
            options?: Parameters<typeof client.beacon.report.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.report.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconReportListKey() {
  return ['beacon', '/beacon/report/list', 'POST'] as const
}

export function usePostBeaconReportList<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.report.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.report.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.report.list.post>[0]
      options?: Parameters<typeof client.beacon.report.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconReportListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beacon.report.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.report.list.post>[0]
        options?: Parameters<typeof client.beacon.report.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.report.list.post>[0]
            options?: Parameters<typeof client.beacon.report.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.report.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconReportSyndicationListKey() {
  return ['beacon', '/beacon/report_syndication/list', 'POST'] as const
}

export function usePostBeaconReportSyndicationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beacon.report_syndication.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beacon.report_syndication.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.report_syndication.list.post>[0]
      options?: Parameters<typeof client.beacon.report_syndication.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconReportSyndicationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.report_syndication.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.report_syndication.list.post>[0]
        options?: Parameters<typeof client.beacon.report_syndication.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.report_syndication.list.post>[0]
            options?: Parameters<typeof client.beacon.report_syndication.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.report_syndication.list.post(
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

export function getPostBeaconReportGetKey() {
  return ['beacon', '/beacon/report/get', 'POST'] as const
}

export function usePostBeaconReportGet<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.report.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.report.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.report.get.post>[0]
      options?: Parameters<typeof client.beacon.report.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconReportGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beacon.report.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.report.get.post>[0]
        options?: Parameters<typeof client.beacon.report.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.report.get.post>[0]
            options?: Parameters<typeof client.beacon.report.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.report.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconReportSyndicationGetKey() {
  return ['beacon', '/beacon/report_syndication/get', 'POST'] as const
}

export function usePostBeaconReportSyndicationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beacon.report_syndication.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beacon.report_syndication.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.report_syndication.get.post>[0]
      options?: Parameters<typeof client.beacon.report_syndication.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconReportSyndicationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.report_syndication.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.report_syndication.get.post>[0]
        options?: Parameters<typeof client.beacon.report_syndication.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.report_syndication.get.post>[0]
            options?: Parameters<typeof client.beacon.report_syndication.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.report_syndication.get.post(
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

export function getPostBeaconUserUpdateKey() {
  return ['beacon', '/beacon/user/update', 'POST'] as const
}

export function usePostBeaconUserUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.user.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.user.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.user.update.post>[0]
      options?: Parameters<typeof client.beacon.user.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconUserUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beacon.user.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.user.update.post>[0]
        options?: Parameters<typeof client.beacon.user.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.user.update.post>[0]
            options?: Parameters<typeof client.beacon.user.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.user.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconDuplicateGetKey() {
  return ['beacon', '/beacon/duplicate/get', 'POST'] as const
}

export function usePostBeaconDuplicateGet<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.duplicate.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beacon.duplicate.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.duplicate.get.post>[0]
      options?: Parameters<typeof client.beacon.duplicate.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconDuplicateGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.duplicate.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.duplicate.get.post>[0]
        options?: Parameters<typeof client.beacon.duplicate.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.duplicate.get.post>[0]
            options?: Parameters<typeof client.beacon.duplicate.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.duplicate.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityVerificationAutofillCreateKey() {
  return ['identity_verification', '/identity_verification/autofill/create', 'POST'] as const
}

export function usePostIdentityVerificationAutofillCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.identity_verification.autofill.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.identity_verification.autofill.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity_verification.autofill.create.post>[0]
      options?: Parameters<typeof client.identity_verification.autofill.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityVerificationAutofillCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.identity_verification.autofill.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity_verification.autofill.create.post>[0]
        options?: Parameters<typeof client.identity_verification.autofill.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity_verification.autofill.create.post>[0]
            options?: Parameters<typeof client.identity_verification.autofill.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity_verification.autofill.create.post(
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

export function getPostBeaconUserHistoryListKey() {
  return ['beacon', '/beacon/user/history/list', 'POST'] as const
}

export function usePostBeaconUserHistoryList<
  TError = Exclude<Awaited<ReturnType<typeof client.beacon.user.history.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beacon.user.history.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.user.history.list.post>[0]
      options?: Parameters<typeof client.beacon.user.history.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconUserHistoryListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.user.history.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.user.history.list.post>[0]
        options?: Parameters<typeof client.beacon.user.history.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.user.history.list.post>[0]
            options?: Parameters<typeof client.beacon.user.history.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.user.history.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeaconUserAccountInsightsGetKey() {
  return ['beacon', '/beacon/user/account_insights/get', 'POST'] as const
}

export function usePostBeaconUserAccountInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beacon.user.account_insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beacon.user.account_insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beacon.user.account_insights.get.post>[0]
      options?: Parameters<typeof client.beacon.user.account_insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeaconUserAccountInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beacon.user.account_insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beacon.user.account_insights.get.post>[0]
        options?: Parameters<typeof client.beacon.user.account_insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beacon.user.account_insights.get.post>[0]
            options?: Parameters<typeof client.beacon.user.account_insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beacon.user.account_insights.get.post(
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

export function getPostProtectUserInsightsGetKey() {
  return ['protect', '/protect/user/insights/get', 'POST'] as const
}

export function usePostProtectUserInsightsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.protect.user.insights.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.protect.user.insights.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.user.insights.get.post>[0]
      options?: Parameters<typeof client.protect.user.insights.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectUserInsightsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.protect.user.insights.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.user.insights.get.post>[0]
        options?: Parameters<typeof client.protect.user.insights.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.user.insights.get.post>[0]
            options?: Parameters<typeof client.protect.user.insights.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.user.insights.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProtectReportCreateKey() {
  return ['protect', '/protect/report/create', 'POST'] as const
}

export function usePostProtectReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.protect.report.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.protect.report.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.report.create.post>[0]
      options?: Parameters<typeof client.protect.report.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectReportCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.protect.report.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.report.create.post>[0]
        options?: Parameters<typeof client.protect.report.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.report.create.post>[0]
            options?: Parameters<typeof client.protect.report.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.report.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProtectCashAdvanceDecisionCreateKey() {
  return ['protect', '/protect/cash_advance/decision/create', 'POST'] as const
}

export function usePostProtectCashAdvanceDecisionCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.protect.cash_advance.decision.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.protect.cash_advance.decision.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.cash_advance.decision.create.post>[0]
      options?: Parameters<typeof client.protect.cash_advance.decision.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectCashAdvanceDecisionCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.protect.cash_advance.decision.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.cash_advance.decision.create.post>[0]
        options?: Parameters<typeof client.protect.cash_advance.decision.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.cash_advance.decision.create.post>[0]
            options?: Parameters<typeof client.protect.cash_advance.decision.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.cash_advance.decision.create.post(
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

export function getPostProtectCashAdvanceRepaymentCreateKey() {
  return ['protect', '/protect/cash_advance/repayment/create', 'POST'] as const
}

export function usePostProtectCashAdvanceRepaymentCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.protect.cash_advance.repayment.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.protect.cash_advance.repayment.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.cash_advance.repayment.create.post>[0]
      options?: Parameters<typeof client.protect.cash_advance.repayment.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectCashAdvanceRepaymentCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.protect.cash_advance.repayment.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.cash_advance.repayment.create.post>[0]
        options?: Parameters<typeof client.protect.cash_advance.repayment.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.cash_advance.repayment.create.post>[0]
            options?: Parameters<typeof client.protect.cash_advance.repayment.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.cash_advance.repayment.create.post(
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

export function getPostProtectCashAdvanceFeedbackUploadKey() {
  return ['protect', '/protect/cash_advance/feedback/upload', 'POST'] as const
}

export function usePostProtectCashAdvanceFeedbackUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.protect.cash_advance.feedback.upload.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.protect.cash_advance.feedback.upload.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.cash_advance.feedback.upload.post>[0]
      options?: Parameters<typeof client.protect.cash_advance.feedback.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectCashAdvanceFeedbackUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.protect.cash_advance.feedback.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.cash_advance.feedback.upload.post>[0]
        options?: Parameters<typeof client.protect.cash_advance.feedback.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.cash_advance.feedback.upload.post>[0]
            options?: Parameters<typeof client.protect.cash_advance.feedback.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.cash_advance.feedback.upload.post(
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

export function getPostProtectComputeKey() {
  return ['protect', '/protect/compute', 'POST'] as const
}

export function usePostProtectCompute<
  TError = Exclude<Awaited<ReturnType<typeof client.protect.compute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.protect.compute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.compute.post>[0]
      options?: Parameters<typeof client.protect.compute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectComputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.protect.compute.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.compute.post>[0]
        options?: Parameters<typeof client.protect.compute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.compute.post>[0]
            options?: Parameters<typeof client.protect.compute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.compute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProtectEventSendKey() {
  return ['protect', '/protect/event/send', 'POST'] as const
}

export function usePostProtectEventSend<
  TError = Exclude<Awaited<ReturnType<typeof client.protect.event.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.protect.event.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.event.send.post>[0]
      options?: Parameters<typeof client.protect.event.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectEventSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.protect.event.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.event.send.post>[0]
        options?: Parameters<typeof client.protect.event.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.event.send.post>[0]
            options?: Parameters<typeof client.protect.event.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.event.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProtectEventGetKey() {
  return ['protect', '/protect/event/get', 'POST'] as const
}

export function usePostProtectEventGet<
  TError = Exclude<Awaited<ReturnType<typeof client.protect.event.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.protect.event.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.protect.event.get.post>[0]
      options?: Parameters<typeof client.protect.event.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProtectEventGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.protect.event.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.protect.event.get.post>[0]
        options?: Parameters<typeof client.protect.event.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.protect.event.get.post>[0]
            options?: Parameters<typeof client.protect.event.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.protect.event.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessVerificationGetKey() {
  return ['business_verification', '/business_verification/get', 'POST'] as const
}

export function usePostBusinessVerificationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.business_verification.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.business_verification.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.business_verification.get.post>[0]
      options?: Parameters<typeof client.business_verification.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessVerificationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.business_verification.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.business_verification.get.post>[0]
        options?: Parameters<typeof client.business_verification.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.business_verification.get.post>[0]
            options?: Parameters<typeof client.business_verification.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.business_verification.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessVerificationCreateKey() {
  return ['business_verification', '/business_verification/create', 'POST'] as const
}

export function usePostBusinessVerificationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.business_verification.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.business_verification.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.business_verification.create.post>[0]
      options?: Parameters<typeof client.business_verification.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessVerificationCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.business_verification.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.business_verification.create.post>[0]
        options?: Parameters<typeof client.business_verification.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.business_verification.create.post>[0]
            options?: Parameters<typeof client.business_verification.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.business_verification.create.post(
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

export function getPostProcessorAuthGetKey() {
  return ['processor', '/processor/auth/get', 'POST'] as const
}

export function usePostProcessorAuthGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.auth.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.processor.auth.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.auth.get.post>[0]
      options?: Parameters<typeof client.processor.auth.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorAuthGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.processor.auth.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.auth.get.post>[0]
        options?: Parameters<typeof client.processor.auth.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.auth.get.post>[0]
            options?: Parameters<typeof client.processor.auth.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.auth.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorAccountGetKey() {
  return ['processor', '/processor/account/get', 'POST'] as const
}

export function usePostProcessorAccountGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.account.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.processor.account.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.account.get.post>[0]
      options?: Parameters<typeof client.processor.account.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorAccountGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.account.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.account.get.post>[0]
        options?: Parameters<typeof client.processor.account.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.account.get.post>[0]
            options?: Parameters<typeof client.processor.account.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.account.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorInvestmentsHoldingsGetKey() {
  return ['processor', '/processor/investments/holdings/get', 'POST'] as const
}

export function usePostProcessorInvestmentsHoldingsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.investments.holdings.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.investments.holdings.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.investments.holdings.get.post>[0]
      options?: Parameters<typeof client.processor.investments.holdings.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorInvestmentsHoldingsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.investments.holdings.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.investments.holdings.get.post>[0]
        options?: Parameters<typeof client.processor.investments.holdings.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.investments.holdings.get.post>[0]
            options?: Parameters<typeof client.processor.investments.holdings.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.investments.holdings.get.post(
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

export function getPostProcessorInvestmentsAuthGetKey() {
  return ['processor', '/processor/investments/auth/get', 'POST'] as const
}

export function usePostProcessorInvestmentsAuthGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.investments.auth.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.investments.auth.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.investments.auth.get.post>[0]
      options?: Parameters<typeof client.processor.investments.auth.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorInvestmentsAuthGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.investments.auth.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.investments.auth.get.post>[0]
        options?: Parameters<typeof client.processor.investments.auth.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.investments.auth.get.post>[0]
            options?: Parameters<typeof client.processor.investments.auth.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.investments.auth.get.post(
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

export function getPostProcessorInvestmentsTransactionsGetKey() {
  return ['processor', '/processor/investments/transactions/get', 'POST'] as const
}

export function usePostProcessorInvestmentsTransactionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.investments.transactions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.investments.transactions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.investments.transactions.get.post>[0]
      options?: Parameters<typeof client.processor.investments.transactions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorInvestmentsTransactionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.investments.transactions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.investments.transactions.get.post>[0]
        options?: Parameters<typeof client.processor.investments.transactions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.investments.transactions.get.post>[0]
            options?: Parameters<typeof client.processor.investments.transactions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.investments.transactions.get.post(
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

export function getPostProcessorTransactionsGetKey() {
  return ['processor', '/processor/transactions/get', 'POST'] as const
}

export function usePostProcessorTransactionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.transactions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.transactions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.transactions.get.post>[0]
      options?: Parameters<typeof client.processor.transactions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTransactionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.transactions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.transactions.get.post>[0]
        options?: Parameters<typeof client.processor.transactions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.transactions.get.post>[0]
            options?: Parameters<typeof client.processor.transactions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.transactions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorTransactionsSyncKey() {
  return ['processor', '/processor/transactions/sync', 'POST'] as const
}

export function usePostProcessorTransactionsSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.transactions.sync.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.transactions.sync.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.transactions.sync.post>[0]
      options?: Parameters<typeof client.processor.transactions.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTransactionsSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.transactions.sync.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.transactions.sync.post>[0]
        options?: Parameters<typeof client.processor.transactions.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.transactions.sync.post>[0]
            options?: Parameters<typeof client.processor.transactions.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.transactions.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorTransactionsRefreshKey() {
  return ['processor', '/processor/transactions/refresh', 'POST'] as const
}

export function usePostProcessorTransactionsRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.transactions.refresh.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.transactions.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.transactions.refresh.post>[0]
      options?: Parameters<typeof client.processor.transactions.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTransactionsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.transactions.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.transactions.refresh.post>[0]
        options?: Parameters<typeof client.processor.transactions.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.transactions.refresh.post>[0]
            options?: Parameters<typeof client.processor.transactions.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.transactions.refresh.post(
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

export function getPostProcessorTransactionsRecurringGetKey() {
  return ['processor', '/processor/transactions/recurring/get', 'POST'] as const
}

export function usePostProcessorTransactionsRecurringGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.transactions.recurring.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.transactions.recurring.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.transactions.recurring.get.post>[0]
      options?: Parameters<typeof client.processor.transactions.recurring.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTransactionsRecurringGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.transactions.recurring.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.transactions.recurring.get.post>[0]
        options?: Parameters<typeof client.processor.transactions.recurring.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.transactions.recurring.get.post>[0]
            options?: Parameters<typeof client.processor.transactions.recurring.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.transactions.recurring.get.post(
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

export function getPostProcessorSignalEvaluateKey() {
  return ['processor', '/processor/signal/evaluate', 'POST'] as const
}

export function usePostProcessorSignalEvaluate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.signal.evaluate.post>[0]
      options?: Parameters<typeof client.processor.signal.evaluate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorSignalEvaluateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.signal.evaluate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.signal.evaluate.post>[0]
        options?: Parameters<typeof client.processor.signal.evaluate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.signal.evaluate.post>[0]
            options?: Parameters<typeof client.processor.signal.evaluate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.signal.evaluate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorSignalDecisionReportKey() {
  return ['processor', '/processor/signal/decision/report', 'POST'] as const
}

export function usePostProcessorSignalDecisionReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.signal.decision.report.post>[0]
      options?: Parameters<typeof client.processor.signal.decision.report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorSignalDecisionReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.signal.decision.report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.signal.decision.report.post>[0]
        options?: Parameters<typeof client.processor.signal.decision.report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.signal.decision.report.post>[0]
            options?: Parameters<typeof client.processor.signal.decision.report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.signal.decision.report.post(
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

export function getPostProcessorSignalReturnReportKey() {
  return ['processor', '/processor/signal/return/report', 'POST'] as const
}

export function usePostProcessorSignalReturnReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.signal.return.report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.return.report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.signal.return.report.post>[0]
      options?: Parameters<typeof client.processor.signal.return.report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorSignalReturnReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.signal.return.report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.signal.return.report.post>[0]
        options?: Parameters<typeof client.processor.signal.return.report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.signal.return.report.post>[0]
            options?: Parameters<typeof client.processor.signal.return.report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.signal.return.report.post(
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

export function getPostProcessorSignalPrepareKey() {
  return ['processor', '/processor/signal/prepare', 'POST'] as const
}

export function usePostProcessorSignalPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.signal.prepare.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.signal.prepare.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.signal.prepare.post>[0]
      options?: Parameters<typeof client.processor.signal.prepare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorSignalPrepareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.signal.prepare.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.signal.prepare.post>[0]
        options?: Parameters<typeof client.processor.signal.prepare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.signal.prepare.post>[0]
            options?: Parameters<typeof client.processor.signal.prepare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.signal.prepare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorBankTransferCreateKey() {
  return ['processor', '/processor/bank_transfer/create', 'POST'] as const
}

export function usePostProcessorBankTransferCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.bank_transfer.create.post>[0]
      options?: Parameters<typeof client.processor.bank_transfer.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorBankTransferCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.bank_transfer.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.bank_transfer.create.post>[0]
        options?: Parameters<typeof client.processor.bank_transfer.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.bank_transfer.create.post>[0]
            options?: Parameters<typeof client.processor.bank_transfer.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.bank_transfer.create.post(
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

export function getPostProcessorLiabilitiesGetKey() {
  return ['processor', '/processor/liabilities/get', 'POST'] as const
}

export function usePostProcessorLiabilitiesGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.liabilities.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.liabilities.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.liabilities.get.post>[0]
      options?: Parameters<typeof client.processor.liabilities.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorLiabilitiesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.liabilities.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.liabilities.get.post>[0]
        options?: Parameters<typeof client.processor.liabilities.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.liabilities.get.post>[0]
            options?: Parameters<typeof client.processor.liabilities.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.liabilities.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorIdentityGetKey() {
  return ['processor', '/processor/identity/get', 'POST'] as const
}

export function usePostProcessorIdentityGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.identity.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.identity.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.identity.get.post>[0]
      options?: Parameters<typeof client.processor.identity.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorIdentityGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.identity.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.identity.get.post>[0]
        options?: Parameters<typeof client.processor.identity.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.identity.get.post>[0]
            options?: Parameters<typeof client.processor.identity.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.identity.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorIdentityMatchKey() {
  return ['processor', '/processor/identity/match', 'POST'] as const
}

export function usePostProcessorIdentityMatch<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.identity.match.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.identity.match.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.identity.match.post>[0]
      options?: Parameters<typeof client.processor.identity.match.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorIdentityMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.identity.match.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.identity.match.post>[0]
        options?: Parameters<typeof client.processor.identity.match.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.identity.match.post>[0]
            options?: Parameters<typeof client.processor.identity.match.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.identity.match.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorBalanceGetKey() {
  return ['processor', '/processor/balance/get', 'POST'] as const
}

export function usePostProcessorBalanceGet<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.balance.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.processor.balance.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.balance.get.post>[0]
      options?: Parameters<typeof client.processor.balance.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorBalanceGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.balance.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.balance.get.post>[0]
        options?: Parameters<typeof client.processor.balance.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.balance.get.post>[0]
            options?: Parameters<typeof client.processor.balance.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.balance.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemWebhookUpdateKey() {
  return ['item', '/item/webhook/update', 'POST'] as const
}

export function usePostItemWebhookUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.webhook.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item.webhook.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.webhook.update.post>[0]
      options?: Parameters<typeof client.item.webhook.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemWebhookUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item.webhook.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.webhook.update.post>[0]
        options?: Parameters<typeof client.item.webhook.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.webhook.update.post>[0]
            options?: Parameters<typeof client.item.webhook.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.webhook.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemAccessTokenInvalidateKey() {
  return ['item', '/item/access_token/invalidate', 'POST'] as const
}

export function usePostItemAccessTokenInvalidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.access_token.invalidate.post>[0]
      options?: Parameters<typeof client.item.access_token.invalidate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemAccessTokenInvalidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.access_token.invalidate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.access_token.invalidate.post>[0]
        options?: Parameters<typeof client.item.access_token.invalidate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.access_token.invalidate.post>[0]
            options?: Parameters<typeof client.item.access_token.invalidate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.access_token.invalidate.post(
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

export function getPostBetaWebhookEventsListKey() {
  return ['beta', '/beta/webhook_events/list', 'POST'] as const
}

export function usePostBetaWebhookEventsList<
  TError = Exclude<Awaited<ReturnType<typeof client.beta.webhook_events.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.webhook_events.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.webhook_events.list.post>[0]
      options?: Parameters<typeof client.beta.webhook_events.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaWebhookEventsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.webhook_events.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.webhook_events.list.post>[0]
        options?: Parameters<typeof client.beta.webhook_events.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.webhook_events.list.post>[0]
            options?: Parameters<typeof client.beta.webhook_events.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.webhook_events.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookVerificationKeyGetKey() {
  return ['webhook_verification_key', '/webhook_verification_key/get', 'POST'] as const
}

export function usePostWebhookVerificationKeyGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhook_verification_key.get.post>[0]
      options?: Parameters<typeof client.webhook_verification_key.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookVerificationKeyGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.webhook_verification_key.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhook_verification_key.get.post>[0]
        options?: Parameters<typeof client.webhook_verification_key.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhook_verification_key.get.post>[0]
            options?: Parameters<typeof client.webhook_verification_key.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook_verification_key.get.post(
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

export function getPostLiabilitiesGetKey() {
  return ['liabilities', '/liabilities/get', 'POST'] as const
}

export function usePostLiabilitiesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.liabilities.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.liabilities.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.liabilities.get.post>[0]
      options?: Parameters<typeof client.liabilities.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiabilitiesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.liabilities.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.liabilities.get.post>[0]
        options?: Parameters<typeof client.liabilities.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.liabilities.get.post>[0]
            options?: Parameters<typeof client.liabilities.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.liabilities.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentInitiationRecipientCreateKey() {
  return ['payment_initiation', '/payment_initiation/recipient/create', 'POST'] as const
}

export function usePostPaymentInitiationRecipientCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.recipient.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.recipient.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationRecipientCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.recipient.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.recipient.create.post>[0]
        options?: Parameters<typeof client.payment_initiation.recipient.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.recipient.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.recipient.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.recipient.create.post(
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

export function getPostPaymentInitiationPaymentReverseKey() {
  return ['payment_initiation', '/payment_initiation/payment/reverse', 'POST'] as const
}

export function usePostPaymentInitiationPaymentReverse<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.payment.reverse.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.reverse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationPaymentReverseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.payment.reverse.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.payment.reverse.post>[0]
        options?: Parameters<typeof client.payment_initiation.payment.reverse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.payment.reverse.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.reverse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.payment.reverse.post(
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

export function getPostPaymentInitiationRecipientGetKey() {
  return ['payment_initiation', '/payment_initiation/recipient/get', 'POST'] as const
}

export function usePostPaymentInitiationRecipientGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.recipient.get.post>[0]
      options?: Parameters<typeof client.payment_initiation.recipient.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationRecipientGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.recipient.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.recipient.get.post>[0]
        options?: Parameters<typeof client.payment_initiation.recipient.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.recipient.get.post>[0]
            options?: Parameters<typeof client.payment_initiation.recipient.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.recipient.get.post(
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

export function getPostPaymentInitiationRecipientListKey() {
  return ['payment_initiation', '/payment_initiation/recipient/list', 'POST'] as const
}

export function usePostPaymentInitiationRecipientList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.recipient.list.post>[0]
      options?: Parameters<typeof client.payment_initiation.recipient.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationRecipientListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.recipient.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.recipient.list.post>[0]
        options?: Parameters<typeof client.payment_initiation.recipient.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.recipient.list.post>[0]
            options?: Parameters<typeof client.payment_initiation.recipient.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.recipient.list.post(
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

export function getPostPaymentInitiationPaymentCreateKey() {
  return ['payment_initiation', '/payment_initiation/payment/create', 'POST'] as const
}

export function usePostPaymentInitiationPaymentCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.payment.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationPaymentCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.payment.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.payment.create.post>[0]
        options?: Parameters<typeof client.payment_initiation.payment.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.payment.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.payment.create.post(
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

export function getPostPaymentInitiationPaymentTokenCreateKey() {
  return ['payment_initiation', '/payment_initiation/payment/token/create', 'POST'] as const
}

export function usePostPaymentInitiationPaymentTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.payment.token.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationPaymentTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.payment.token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.payment.token.create.post>[0]
        options?: Parameters<typeof client.payment_initiation.payment.token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.payment.token.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.payment.token.create.post(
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

export function getPostPaymentInitiationConsentCreateKey() {
  return ['payment_initiation', '/payment_initiation/consent/create', 'POST'] as const
}

export function usePostPaymentInitiationConsentCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.consent.create.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationConsentCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.consent.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.consent.create.post>[0]
        options?: Parameters<typeof client.payment_initiation.consent.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.consent.create.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.consent.create.post(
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

export function getPostPaymentInitiationConsentGetKey() {
  return ['payment_initiation', '/payment_initiation/consent/get', 'POST'] as const
}

export function usePostPaymentInitiationConsentGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.consent.get.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationConsentGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.consent.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.consent.get.post>[0]
        options?: Parameters<typeof client.payment_initiation.consent.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.consent.get.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.consent.get.post(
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

export function getPostPaymentInitiationConsentRevokeKey() {
  return ['payment_initiation', '/payment_initiation/consent/revoke', 'POST'] as const
}

export function usePostPaymentInitiationConsentRevoke<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.consent.revoke.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationConsentRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.consent.revoke.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.consent.revoke.post>[0]
        options?: Parameters<typeof client.payment_initiation.consent.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.consent.revoke.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.consent.revoke.post(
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

export function getPostPaymentInitiationConsentPaymentExecuteKey() {
  return ['payment_initiation', '/payment_initiation/consent/payment/execute', 'POST'] as const
}

export function usePostPaymentInitiationConsentPaymentExecute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[0]
      options?: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationConsentPaymentExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.consent.payment.execute.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[0]
        options?: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[0]
            options?: Parameters<typeof client.payment_initiation.consent.payment.execute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.consent.payment.execute.post(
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

export function getPostSandboxItemResetLoginKey() {
  return ['sandbox', '/sandbox/item/reset_login', 'POST'] as const
}

export function usePostSandboxItemResetLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.item.reset_login.post>[0]
      options?: Parameters<typeof client.sandbox.item.reset_login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxItemResetLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.item.reset_login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.item.reset_login.post>[0]
        options?: Parameters<typeof client.sandbox.item.reset_login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.item.reset_login.post>[0]
            options?: Parameters<typeof client.sandbox.item.reset_login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.item.reset_login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxItemApplicationSeedKey() {
  return ['sandbox', '/sandbox/item/application/seed', 'POST'] as const
}

export function usePostSandboxItemApplicationSeed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.application.seed.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.application.seed.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.item.application.seed.post>[0]
      options?: Parameters<typeof client.sandbox.item.application.seed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxItemApplicationSeedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.item.application.seed.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.item.application.seed.post>[0]
        options?: Parameters<typeof client.sandbox.item.application.seed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.item.application.seed.post>[0]
            options?: Parameters<typeof client.sandbox.item.application.seed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.item.application.seed.post(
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

export function getPostSandboxFdxConsentSeedKey() {
  return ['sandbox', '/sandbox/fdx/consent/seed', 'POST'] as const
}

export function usePostSandboxFdxConsentSeed<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.fdx.consent.seed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.fdx.consent.seed.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.fdx.consent.seed.post>[0]
      options?: Parameters<typeof client.sandbox.fdx.consent.seed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxFdxConsentSeedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.fdx.consent.seed.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.fdx.consent.seed.post>[0]
        options?: Parameters<typeof client.sandbox.fdx.consent.seed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.fdx.consent.seed.post>[0]
            options?: Parameters<typeof client.sandbox.fdx.consent.seed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.fdx.consent.seed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxItemSetVerificationStatusKey() {
  return ['sandbox', '/sandbox/item/set_verification_status', 'POST'] as const
}

export function usePostSandboxItemSetVerificationStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.item.set_verification_status.post>[0]
      options?: Parameters<typeof client.sandbox.item.set_verification_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxItemSetVerificationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.item.set_verification_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.item.set_verification_status.post>[0]
        options?: Parameters<typeof client.sandbox.item.set_verification_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.item.set_verification_status.post>[0]
            options?: Parameters<typeof client.sandbox.item.set_verification_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.item.set_verification_status.post(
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

export function getPostSandboxUserResetLoginKey() {
  return ['sandbox', '/sandbox/user/reset_login', 'POST'] as const
}

export function usePostSandboxUserResetLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.user.reset_login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.user.reset_login.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.user.reset_login.post>[0]
      options?: Parameters<typeof client.sandbox.user.reset_login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxUserResetLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.user.reset_login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.user.reset_login.post>[0]
        options?: Parameters<typeof client.sandbox.user.reset_login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.user.reset_login.post>[0]
            options?: Parameters<typeof client.sandbox.user.reset_login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.user.reset_login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemPublicTokenExchangeKey() {
  return ['item', '/item/public_token/exchange', 'POST'] as const
}

export function usePostItemPublicTokenExchange<
  TError = Exclude<
    Awaited<ReturnType<typeof client.item.public_token.exchange.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.item.public_token.exchange.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.public_token.exchange.post>[0]
      options?: Parameters<typeof client.item.public_token.exchange.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemPublicTokenExchangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.public_token.exchange.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.public_token.exchange.post>[0]
        options?: Parameters<typeof client.item.public_token.exchange.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.public_token.exchange.post>[0]
            options?: Parameters<typeof client.item.public_token.exchange.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.public_token.exchange.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemPublicTokenCreateKey() {
  return ['item', '/item/public_token/create', 'POST'] as const
}

export function usePostItemPublicTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.public_token.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.item.public_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.public_token.create.post>[0]
      options?: Parameters<typeof client.item.public_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemPublicTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.item.public_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.public_token.create.post>[0]
        options?: Parameters<typeof client.item.public_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.public_token.create.post>[0]
            options?: Parameters<typeof client.item.public_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.public_token.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserCreateKey() {
  return ['user', '/user/create', 'POST'] as const
}

export function usePostUserCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.create.post>[0]
      options?: Parameters<typeof client.user.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.create.post>[0]
        options?: Parameters<typeof client.user.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.create.post>[0]
            options?: Parameters<typeof client.user.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserGetKey() {
  return ['user', '/user/get', 'POST'] as const
}

export function usePostUserGet<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.get.post>[0]
      options?: Parameters<typeof client.user.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.get.post>[0]
        options?: Parameters<typeof client.user.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.get.post>[0]
            options?: Parameters<typeof client.user.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserIdentityRemoveKey() {
  return ['user', '/user/identity/remove', 'POST'] as const
}

export function usePostUserIdentityRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.user.identity.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.identity.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.identity.remove.post>[0]
      options?: Parameters<typeof client.user.identity.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserIdentityRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.identity.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.identity.remove.post>[0]
        options?: Parameters<typeof client.user.identity.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.identity.remove.post>[0]
            options?: Parameters<typeof client.user.identity.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.identity.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserUpdateKey() {
  return ['user', '/user/update', 'POST'] as const
}

export function usePostUserUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.update.post>[0]
      options?: Parameters<typeof client.user.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.update.post>[0]
        options?: Parameters<typeof client.user.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.update.post>[0]
            options?: Parameters<typeof client.user.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserRemoveKey() {
  return ['user', '/user/remove', 'POST'] as const
}

export function usePostUserRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.user.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.remove.post>[0]
      options?: Parameters<typeof client.user.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.remove.post>[0]
        options?: Parameters<typeof client.user.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.remove.post>[0]
            options?: Parameters<typeof client.user.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserProductsTerminateKey() {
  return ['user', '/user/products/terminate', 'POST'] as const
}

export function usePostUserProductsTerminate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.products.terminate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.products.terminate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.products.terminate.post>[0]
      options?: Parameters<typeof client.user.products.terminate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserProductsTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.products.terminate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.products.terminate.post>[0]
        options?: Parameters<typeof client.user.products.terminate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.products.terminate.post>[0]
            options?: Parameters<typeof client.user.products.terminate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.products.terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserTransferLimitsGetKey() {
  return ['user', '/user/transfer/limits/get', 'POST'] as const
}

export function usePostUserTransferLimitsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.user.transfer.limits.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.transfer.limits.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.transfer.limits.get.post>[0]
      options?: Parameters<typeof client.user.transfer.limits.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserTransferLimitsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.transfer.limits.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.transfer.limits.get.post>[0]
        options?: Parameters<typeof client.user.transfer.limits.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.transfer.limits.get.post>[0]
            options?: Parameters<typeof client.user.transfer.limits.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.transfer.limits.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserItemsGetKey() {
  return ['user', '/user/items/get', 'POST'] as const
}

export function usePostUserItemsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.user.items.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.items.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.items.get.post>[0]
      options?: Parameters<typeof client.user.items.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserItemsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.items.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.items.get.post>[0]
        options?: Parameters<typeof client.user.items.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.items.get.post>[0]
            options?: Parameters<typeof client.user.items.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.items.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserItemsAssociateKey() {
  return ['user', '/user/items/associate', 'POST'] as const
}

export function usePostUserItemsAssociate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.items.associate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.items.associate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.items.associate.post>[0]
      options?: Parameters<typeof client.user.items.associate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserItemsAssociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.items.associate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.items.associate.post>[0]
        options?: Parameters<typeof client.user.items.associate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.items.associate.post>[0]
            options?: Parameters<typeof client.user.items.associate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.items.associate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserItemsRemoveKey() {
  return ['user', '/user/items/remove', 'POST'] as const
}

export function usePostUserItemsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.user.items.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.items.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.items.remove.post>[0]
      options?: Parameters<typeof client.user.items.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserItemsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.items.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.items.remove.post>[0]
        options?: Parameters<typeof client.user.items.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.items.remove.post>[0]
            options?: Parameters<typeof client.user.items.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.items.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserThirdPartyTokenCreateKey() {
  return ['user', '/user/third_party_token/create', 'POST'] as const
}

export function usePostUserThirdPartyTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.third_party_token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.third_party_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.third_party_token.create.post>[0]
      options?: Parameters<typeof client.user.third_party_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserThirdPartyTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.third_party_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.third_party_token.create.post>[0]
        options?: Parameters<typeof client.user.third_party_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.third_party_token.create.post>[0]
            options?: Parameters<typeof client.user.third_party_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.third_party_token.create.post(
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

export function getPostUserThirdPartyTokenRemoveKey() {
  return ['user', '/user/third_party_token/remove', 'POST'] as const
}

export function usePostUserThirdPartyTokenRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.third_party_token.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.third_party_token.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.third_party_token.remove.post>[0]
      options?: Parameters<typeof client.user.third_party_token.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserThirdPartyTokenRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.third_party_token.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.third_party_token.remove.post>[0]
        options?: Parameters<typeof client.user.third_party_token.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.third_party_token.remove.post>[0]
            options?: Parameters<typeof client.user.third_party_token.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.third_party_token.remove.post(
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

export function getPostCreditSessionsGetKey() {
  return ['credit', '/credit/sessions/get', 'POST'] as const
}

export function usePostCreditSessionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.sessions.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.sessions.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.sessions.get.post>[0]
      options?: Parameters<typeof client.credit.sessions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditSessionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.credit.sessions.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.sessions.get.post>[0]
        options?: Parameters<typeof client.credit.sessions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.sessions.get.post>[0]
            options?: Parameters<typeof client.credit.sessions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.sessions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentInitiationPaymentGetKey() {
  return ['payment_initiation', '/payment_initiation/payment/get', 'POST'] as const
}

export function usePostPaymentInitiationPaymentGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.payment.get.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationPaymentGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.payment.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.payment.get.post>[0]
        options?: Parameters<typeof client.payment_initiation.payment.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.payment.get.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.payment.get.post(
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

export function getPostPaymentInitiationPaymentListKey() {
  return ['payment_initiation', '/payment_initiation/payment/list', 'POST'] as const
}

export function usePostPaymentInitiationPaymentList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_initiation.payment.list.post>[0]
      options?: Parameters<typeof client.payment_initiation.payment.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentInitiationPaymentListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_initiation.payment.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_initiation.payment.list.post>[0]
        options?: Parameters<typeof client.payment_initiation.payment.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_initiation.payment.list.post>[0]
            options?: Parameters<typeof client.payment_initiation.payment.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_initiation.payment.list.post(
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

export function getPostInvestmentsHoldingsGetKey() {
  return ['investments', '/investments/holdings/get', 'POST'] as const
}

export function usePostInvestmentsHoldingsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.investments.holdings.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.investments.holdings.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.investments.holdings.get.post>[0]
      options?: Parameters<typeof client.investments.holdings.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvestmentsHoldingsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.investments.holdings.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.investments.holdings.get.post>[0]
        options?: Parameters<typeof client.investments.holdings.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.investments.holdings.get.post>[0]
            options?: Parameters<typeof client.investments.holdings.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.investments.holdings.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvestmentsTransactionsGetKey() {
  return ['investments', '/investments/transactions/get', 'POST'] as const
}

export function usePostInvestmentsTransactionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.investments.transactions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.investments.transactions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.investments.transactions.get.post>[0]
      options?: Parameters<typeof client.investments.transactions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvestmentsTransactionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.investments.transactions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.investments.transactions.get.post>[0]
        options?: Parameters<typeof client.investments.transactions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.investments.transactions.get.post>[0]
            options?: Parameters<typeof client.investments.transactions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.investments.transactions.get.post(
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

export function getPostInvestmentsRefreshKey() {
  return ['investments', '/investments/refresh', 'POST'] as const
}

export function usePostInvestmentsRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.investments.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.investments.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.investments.refresh.post>[0]
      options?: Parameters<typeof client.investments.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvestmentsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.investments.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.investments.refresh.post>[0]
        options?: Parameters<typeof client.investments.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.investments.refresh.post>[0]
            options?: Parameters<typeof client.investments.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.investments.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvestmentsAuthGetKey() {
  return ['investments', '/investments/auth/get', 'POST'] as const
}

export function usePostInvestmentsAuthGet<
  TError = Exclude<Awaited<ReturnType<typeof client.investments.auth.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.investments.auth.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.investments.auth.get.post>[0]
      options?: Parameters<typeof client.investments.auth.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvestmentsAuthGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.investments.auth.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.investments.auth.get.post>[0]
        options?: Parameters<typeof client.investments.auth.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.investments.auth.get.post>[0]
            options?: Parameters<typeof client.investments.auth.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.investments.auth.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorTokenCreateKey() {
  return ['processor', '/processor/token/create', 'POST'] as const
}

export function usePostProcessorTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.processor.token.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.token.create.post>[0]
      options?: Parameters<typeof client.processor.token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.token.create.post>[0]
        options?: Parameters<typeof client.processor.token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.token.create.post>[0]
            options?: Parameters<typeof client.processor.token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.token.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcessorTokenPermissionsSetKey() {
  return ['processor', '/processor/token/permissions/set', 'POST'] as const
}

export function usePostProcessorTokenPermissionsSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.token.permissions.set.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.token.permissions.set.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.token.permissions.set.post>[0]
      options?: Parameters<typeof client.processor.token.permissions.set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTokenPermissionsSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.token.permissions.set.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.token.permissions.set.post>[0]
        options?: Parameters<typeof client.processor.token.permissions.set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.token.permissions.set.post>[0]
            options?: Parameters<typeof client.processor.token.permissions.set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.token.permissions.set.post(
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

export function getPostProcessorTokenPermissionsGetKey() {
  return ['processor', '/processor/token/permissions/get', 'POST'] as const
}

export function usePostProcessorTokenPermissionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.token.permissions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.token.permissions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.token.permissions.get.post>[0]
      options?: Parameters<typeof client.processor.token.permissions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTokenPermissionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.token.permissions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.token.permissions.get.post>[0]
        options?: Parameters<typeof client.processor.token.permissions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.token.permissions.get.post>[0]
            options?: Parameters<typeof client.processor.token.permissions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.token.permissions.get.post(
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

export function getPostProcessorTokenWebhookUpdateKey() {
  return ['processor', '/processor/token/webhook/update', 'POST'] as const
}

export function usePostProcessorTokenWebhookUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.token.webhook.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.token.webhook.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.token.webhook.update.post>[0]
      options?: Parameters<typeof client.processor.token.webhook.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorTokenWebhookUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.token.webhook.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.token.webhook.update.post>[0]
        options?: Parameters<typeof client.processor.token.webhook.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.token.webhook.update.post>[0]
            options?: Parameters<typeof client.processor.token.webhook.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.token.webhook.update.post(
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

export function getPostProcessorStripeBankAccountTokenCreateKey() {
  return ['processor', '/processor/stripe/bank_account_token/create', 'POST'] as const
}

export function usePostProcessorStripeBankAccountTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[0]
      options?: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorStripeBankAccountTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.stripe.bank_account_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[0]
        options?: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[0]
            options?: Parameters<typeof client.processor.stripe.bank_account_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.stripe.bank_account_token.create.post(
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

export function getPostProcessorApexProcessorTokenCreateKey() {
  return ['processor', '/processor/apex/processor_token/create', 'POST'] as const
}

export function usePostProcessorApexProcessorTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.processor.apex.processor_token.create.post>[0]
      options?: Parameters<typeof client.processor.apex.processor_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcessorApexProcessorTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.processor.apex.processor_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.processor.apex.processor_token.create.post>[0]
        options?: Parameters<typeof client.processor.apex.processor_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.processor.apex.processor_token.create.post>[0]
            options?: Parameters<typeof client.processor.apex.processor_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.processor.apex.processor_token.create.post(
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

export function getPostItemImportKey() {
  return ['item', '/item/import', 'POST'] as const
}

export function usePostItemImport<
  TError = Exclude<Awaited<ReturnType<typeof client.item.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item.import.post>[0]
      options?: Parameters<typeof client.item.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item.import.post>[0]
        options?: Parameters<typeof client.item.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item.import.post>[0]
            options?: Parameters<typeof client.item.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLinkTokenCreateKey() {
  return ['link', '/link/token/create', 'POST'] as const
}

export function usePostLinkTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.link.token.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.link.token.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.link.token.create.post>[0]
      options?: Parameters<typeof client.link.token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinkTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.link.token.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.link.token.create.post>[0]
        options?: Parameters<typeof client.link.token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.link.token.create.post>[0]
            options?: Parameters<typeof client.link.token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.link.token.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLinkTokenGetKey() {
  return ['link', '/link/token/get', 'POST'] as const
}

export function usePostLinkTokenGet<
  TError = Exclude<Awaited<ReturnType<typeof client.link.token.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.link.token.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.link.token.get.post>[0]
      options?: Parameters<typeof client.link.token.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinkTokenGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.link.token.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.link.token.get.post>[0]
        options?: Parameters<typeof client.link.token.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.link.token.get.post>[0]
            options?: Parameters<typeof client.link.token.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.link.token.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLinkOauthCorrelationIdExchangeKey() {
  return ['link', '/link/oauth/correlation_id/exchange', 'POST'] as const
}

export function usePostLinkOauthCorrelationIdExchange<
  TError = Exclude<
    Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[0]
      options?: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinkOauthCorrelationIdExchangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.link.oauth.correlation_id.exchange.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[0]
        options?: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[0]
            options?: Parameters<typeof client.link.oauth.correlation_id.exchange.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.link.oauth.correlation_id.exchange.post(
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

export function getPostSessionTokenCreateKey() {
  return ['session', '/session/token/create', 'POST'] as const
}

export function usePostSessionTokenCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.session.token.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.session.token.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.session.token.create.post>[0]
      options?: Parameters<typeof client.session.token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.session.token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.session.token.create.post>[0]
        options?: Parameters<typeof client.session.token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.session.token.create.post>[0]
            options?: Parameters<typeof client.session.token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.session.token.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferGetKey() {
  return ['transfer', '/transfer/get', 'POST'] as const
}

export function usePostTransferGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.get.post>[0]
      options?: Parameters<typeof client.transfer.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.get.post>[0]
        options?: Parameters<typeof client.transfer.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.get.post>[0]
            options?: Parameters<typeof client.transfer.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRecurringGetKey() {
  return ['transfer', '/transfer/recurring/get', 'POST'] as const
}

export function usePostTransferRecurringGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.recurring.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.recurring.get.post>[0]
      options?: Parameters<typeof client.transfer.recurring.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRecurringGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.recurring.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.recurring.get.post>[0]
        options?: Parameters<typeof client.transfer.recurring.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.recurring.get.post>[0]
            options?: Parameters<typeof client.transfer.recurring.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.recurring.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferGetKey() {
  return ['bank_transfer', '/bank_transfer/get', 'POST'] as const
}

export function usePostBankTransferGet<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.get.post>[0]
      options?: Parameters<typeof client.bank_transfer.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bank_transfer.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.get.post>[0]
        options?: Parameters<typeof client.bank_transfer.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.get.post>[0]
            options?: Parameters<typeof client.bank_transfer.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferAuthorizationCreateKey() {
  return ['transfer', '/transfer/authorization/create', 'POST'] as const
}

export function usePostTransferAuthorizationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.authorization.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.authorization.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.authorization.create.post>[0]
      options?: Parameters<typeof client.transfer.authorization.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferAuthorizationCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.authorization.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.authorization.create.post>[0]
        options?: Parameters<typeof client.transfer.authorization.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.authorization.create.post>[0]
            options?: Parameters<typeof client.transfer.authorization.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.authorization.create.post(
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

export function getPostTransferAuthorizationCancelKey() {
  return ['transfer', '/transfer/authorization/cancel', 'POST'] as const
}

export function usePostTransferAuthorizationCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.authorization.cancel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.authorization.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.authorization.cancel.post>[0]
      options?: Parameters<typeof client.transfer.authorization.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferAuthorizationCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.authorization.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.authorization.cancel.post>[0]
        options?: Parameters<typeof client.transfer.authorization.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.authorization.cancel.post>[0]
            options?: Parameters<typeof client.transfer.authorization.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.authorization.cancel.post(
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

export function getPostTransferBalanceGetKey() {
  return ['transfer', '/transfer/balance/get', 'POST'] as const
}

export function usePostTransferBalanceGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.balance.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.balance.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.balance.get.post>[0]
      options?: Parameters<typeof client.transfer.balance.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferBalanceGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.balance.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.balance.get.post>[0]
        options?: Parameters<typeof client.transfer.balance.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.balance.get.post>[0]
            options?: Parameters<typeof client.transfer.balance.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.balance.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferCapabilitiesGetKey() {
  return ['transfer', '/transfer/capabilities/get', 'POST'] as const
}

export function usePostTransferCapabilitiesGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.capabilities.get.post>[0]
      options?: Parameters<typeof client.transfer.capabilities.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferCapabilitiesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.capabilities.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.capabilities.get.post>[0]
        options?: Parameters<typeof client.transfer.capabilities.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.capabilities.get.post>[0]
            options?: Parameters<typeof client.transfer.capabilities.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.capabilities.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferConfigurationGetKey() {
  return ['transfer', '/transfer/configuration/get', 'POST'] as const
}

export function usePostTransferConfigurationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.configuration.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.configuration.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.configuration.get.post>[0]
      options?: Parameters<typeof client.transfer.configuration.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferConfigurationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.configuration.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.configuration.get.post>[0]
        options?: Parameters<typeof client.transfer.configuration.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.configuration.get.post>[0]
            options?: Parameters<typeof client.transfer.configuration.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.configuration.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferLedgerGetKey() {
  return ['transfer', '/transfer/ledger/get', 'POST'] as const
}

export function usePostTransferLedgerGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.ledger.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.ledger.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.ledger.get.post>[0]
      options?: Parameters<typeof client.transfer.ledger.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferLedgerGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.ledger.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.ledger.get.post>[0]
        options?: Parameters<typeof client.transfer.ledger.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.ledger.get.post>[0]
            options?: Parameters<typeof client.transfer.ledger.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.ledger.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferLedgerDistributeKey() {
  return ['transfer', '/transfer/ledger/distribute', 'POST'] as const
}

export function usePostTransferLedgerDistribute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.ledger.distribute.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.ledger.distribute.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.ledger.distribute.post>[0]
      options?: Parameters<typeof client.transfer.ledger.distribute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferLedgerDistributeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.ledger.distribute.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.ledger.distribute.post>[0]
        options?: Parameters<typeof client.transfer.ledger.distribute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.ledger.distribute.post>[0]
            options?: Parameters<typeof client.transfer.ledger.distribute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.ledger.distribute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferLedgerDepositKey() {
  return ['transfer', '/transfer/ledger/deposit', 'POST'] as const
}

export function usePostTransferLedgerDeposit<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.ledger.deposit.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.ledger.deposit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.ledger.deposit.post>[0]
      options?: Parameters<typeof client.transfer.ledger.deposit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferLedgerDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.ledger.deposit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.ledger.deposit.post>[0]
        options?: Parameters<typeof client.transfer.ledger.deposit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.ledger.deposit.post>[0]
            options?: Parameters<typeof client.transfer.ledger.deposit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.ledger.deposit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferLedgerWithdrawKey() {
  return ['transfer', '/transfer/ledger/withdraw', 'POST'] as const
}

export function usePostTransferLedgerWithdraw<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.ledger.withdraw.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.ledger.withdraw.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.ledger.withdraw.post>[0]
      options?: Parameters<typeof client.transfer.ledger.withdraw.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferLedgerWithdrawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.ledger.withdraw.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.ledger.withdraw.post>[0]
        options?: Parameters<typeof client.transfer.ledger.withdraw.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.ledger.withdraw.post>[0]
            options?: Parameters<typeof client.transfer.ledger.withdraw.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.ledger.withdraw.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferOriginatorFundingAccountUpdateKey() {
  return ['transfer', '/transfer/originator/funding_account/update', 'POST'] as const
}

export function usePostTransferOriginatorFundingAccountUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.originator.funding_account.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.funding_account.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.originator.funding_account.update.post>[0]
      options?: Parameters<typeof client.transfer.originator.funding_account.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferOriginatorFundingAccountUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.originator.funding_account.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.originator.funding_account.update.post>[0]
        options?: Parameters<typeof client.transfer.originator.funding_account.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.originator.funding_account.update.post>[0]
            options?: Parameters<typeof client.transfer.originator.funding_account.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.originator.funding_account.update.post(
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

export function getPostTransferOriginatorFundingAccountCreateKey() {
  return ['transfer', '/transfer/originator/funding_account/create', 'POST'] as const
}

export function usePostTransferOriginatorFundingAccountCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.originator.funding_account.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.funding_account.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.originator.funding_account.create.post>[0]
      options?: Parameters<typeof client.transfer.originator.funding_account.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferOriginatorFundingAccountCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.originator.funding_account.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.originator.funding_account.create.post>[0]
        options?: Parameters<typeof client.transfer.originator.funding_account.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.originator.funding_account.create.post>[0]
            options?: Parameters<typeof client.transfer.originator.funding_account.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.originator.funding_account.create.post(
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

export function getPostTransferMetricsGetKey() {
  return ['transfer', '/transfer/metrics/get', 'POST'] as const
}

export function usePostTransferMetricsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.metrics.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.metrics.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.metrics.get.post>[0]
      options?: Parameters<typeof client.transfer.metrics.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferMetricsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.metrics.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.metrics.get.post>[0]
        options?: Parameters<typeof client.transfer.metrics.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.metrics.get.post>[0]
            options?: Parameters<typeof client.transfer.metrics.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.metrics.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferCreateKey() {
  return ['transfer', '/transfer/create', 'POST'] as const
}

export function usePostTransferCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.create.post>[0]
      options?: Parameters<typeof client.transfer.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.create.post>[0]
        options?: Parameters<typeof client.transfer.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.create.post>[0]
            options?: Parameters<typeof client.transfer.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRecurringCreateKey() {
  return ['transfer', '/transfer/recurring/create', 'POST'] as const
}

export function usePostTransferRecurringCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.recurring.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.recurring.create.post>[0]
      options?: Parameters<typeof client.transfer.recurring.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRecurringCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.recurring.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.recurring.create.post>[0]
        options?: Parameters<typeof client.transfer.recurring.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.recurring.create.post>[0]
            options?: Parameters<typeof client.transfer.recurring.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.recurring.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferCreateKey() {
  return ['bank_transfer', '/bank_transfer/create', 'POST'] as const
}

export function usePostBankTransferCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.create.post>[0]
      options?: Parameters<typeof client.bank_transfer.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.create.post>[0]
        options?: Parameters<typeof client.bank_transfer.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.create.post>[0]
            options?: Parameters<typeof client.bank_transfer.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferListKey() {
  return ['transfer', '/transfer/list', 'POST'] as const
}

export function usePostTransferList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.list.post>[0]
      options?: Parameters<typeof client.transfer.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.list.post>[0]
        options?: Parameters<typeof client.transfer.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.list.post>[0]
            options?: Parameters<typeof client.transfer.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRecurringListKey() {
  return ['transfer', '/transfer/recurring/list', 'POST'] as const
}

export function usePostTransferRecurringList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.recurring.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.recurring.list.post>[0]
      options?: Parameters<typeof client.transfer.recurring.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRecurringListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.recurring.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.recurring.list.post>[0]
        options?: Parameters<typeof client.transfer.recurring.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.recurring.list.post>[0]
            options?: Parameters<typeof client.transfer.recurring.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.recurring.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferListKey() {
  return ['bank_transfer', '/bank_transfer/list', 'POST'] as const
}

export function usePostBankTransferList<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.list.post>[0]
      options?: Parameters<typeof client.bank_transfer.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bank_transfer.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.list.post>[0]
        options?: Parameters<typeof client.bank_transfer.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.list.post>[0]
            options?: Parameters<typeof client.bank_transfer.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferCancelKey() {
  return ['transfer', '/transfer/cancel', 'POST'] as const
}

export function usePostTransferCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.cancel.post>[0]
      options?: Parameters<typeof client.transfer.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.cancel.post>[0]
        options?: Parameters<typeof client.transfer.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.cancel.post>[0]
            options?: Parameters<typeof client.transfer.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRecurringCancelKey() {
  return ['transfer', '/transfer/recurring/cancel', 'POST'] as const
}

export function usePostTransferRecurringCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.recurring.cancel.post>[0]
      options?: Parameters<typeof client.transfer.recurring.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRecurringCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.recurring.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.recurring.cancel.post>[0]
        options?: Parameters<typeof client.transfer.recurring.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.recurring.cancel.post>[0]
            options?: Parameters<typeof client.transfer.recurring.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.recurring.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferCancelKey() {
  return ['bank_transfer', '/bank_transfer/cancel', 'POST'] as const
}

export function usePostBankTransferCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.cancel.post>[0]
      options?: Parameters<typeof client.bank_transfer.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.cancel.post>[0]
        options?: Parameters<typeof client.bank_transfer.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.cancel.post>[0]
            options?: Parameters<typeof client.bank_transfer.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferEventListKey() {
  return ['transfer', '/transfer/event/list', 'POST'] as const
}

export function usePostTransferEventList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.event.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.event.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.event.list.post>[0]
      options?: Parameters<typeof client.transfer.event.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferEventListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.event.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.event.list.post>[0]
        options?: Parameters<typeof client.transfer.event.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.event.list.post>[0]
            options?: Parameters<typeof client.transfer.event.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.event.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferLedgerEventListKey() {
  return ['transfer', '/transfer/ledger/event/list', 'POST'] as const
}

export function usePostTransferLedgerEventList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.ledger.event.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.ledger.event.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.ledger.event.list.post>[0]
      options?: Parameters<typeof client.transfer.ledger.event.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferLedgerEventListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.ledger.event.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.ledger.event.list.post>[0]
        options?: Parameters<typeof client.transfer.ledger.event.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.ledger.event.list.post>[0]
            options?: Parameters<typeof client.transfer.ledger.event.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.ledger.event.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferEventListKey() {
  return ['bank_transfer', '/bank_transfer/event/list', 'POST'] as const
}

export function usePostBankTransferEventList<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.event.list.post>[0]
      options?: Parameters<typeof client.bank_transfer.event.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferEventListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.event.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.event.list.post>[0]
        options?: Parameters<typeof client.bank_transfer.event.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.event.list.post>[0]
            options?: Parameters<typeof client.bank_transfer.event.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.event.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferEventSyncKey() {
  return ['transfer', '/transfer/event/sync', 'POST'] as const
}

export function usePostTransferEventSync<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.event.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.event.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.event.sync.post>[0]
      options?: Parameters<typeof client.transfer.event.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferEventSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.event.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.event.sync.post>[0]
        options?: Parameters<typeof client.transfer.event.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.event.sync.post>[0]
            options?: Parameters<typeof client.transfer.event.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.event.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferEventSyncKey() {
  return ['bank_transfer', '/bank_transfer/event/sync', 'POST'] as const
}

export function usePostBankTransferEventSync<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.event.sync.post>[0]
      options?: Parameters<typeof client.bank_transfer.event.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferEventSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.event.sync.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.event.sync.post>[0]
        options?: Parameters<typeof client.bank_transfer.event.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.event.sync.post>[0]
            options?: Parameters<typeof client.bank_transfer.event.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.event.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferSweepGetKey() {
  return ['transfer', '/transfer/sweep/get', 'POST'] as const
}

export function usePostTransferSweepGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.sweep.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.sweep.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.sweep.get.post>[0]
      options?: Parameters<typeof client.transfer.sweep.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferSweepGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.sweep.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.sweep.get.post>[0]
        options?: Parameters<typeof client.transfer.sweep.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.sweep.get.post>[0]
            options?: Parameters<typeof client.transfer.sweep.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.sweep.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferSweepGetKey() {
  return ['bank_transfer', '/bank_transfer/sweep/get', 'POST'] as const
}

export function usePostBankTransferSweepGet<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.sweep.get.post>[0]
      options?: Parameters<typeof client.bank_transfer.sweep.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferSweepGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.sweep.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.sweep.get.post>[0]
        options?: Parameters<typeof client.bank_transfer.sweep.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.sweep.get.post>[0]
            options?: Parameters<typeof client.bank_transfer.sweep.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.sweep.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferSweepListKey() {
  return ['transfer', '/transfer/sweep/list', 'POST'] as const
}

export function usePostTransferSweepList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.sweep.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.sweep.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.sweep.list.post>[0]
      options?: Parameters<typeof client.transfer.sweep.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferSweepListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.sweep.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.sweep.list.post>[0]
        options?: Parameters<typeof client.transfer.sweep.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.sweep.list.post>[0]
            options?: Parameters<typeof client.transfer.sweep.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.sweep.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferSweepListKey() {
  return ['bank_transfer', '/bank_transfer/sweep/list', 'POST'] as const
}

export function usePostBankTransferSweepList<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.sweep.list.post>[0]
      options?: Parameters<typeof client.bank_transfer.sweep.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferSweepListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.sweep.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.sweep.list.post>[0]
        options?: Parameters<typeof client.bank_transfer.sweep.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.sweep.list.post>[0]
            options?: Parameters<typeof client.bank_transfer.sweep.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.sweep.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferBalanceGetKey() {
  return ['bank_transfer', '/bank_transfer/balance/get', 'POST'] as const
}

export function usePostBankTransferBalanceGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.balance.get.post>[0]
      options?: Parameters<typeof client.bank_transfer.balance.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferBalanceGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.balance.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.balance.get.post>[0]
        options?: Parameters<typeof client.bank_transfer.balance.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.balance.get.post>[0]
            options?: Parameters<typeof client.bank_transfer.balance.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.balance.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransferMigrateAccountKey() {
  return ['bank_transfer', '/bank_transfer/migrate_account', 'POST'] as const
}

export function usePostBankTransferMigrateAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bank_transfer.migrate_account.post>[0]
      options?: Parameters<typeof client.bank_transfer.migrate_account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransferMigrateAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bank_transfer.migrate_account.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bank_transfer.migrate_account.post>[0]
        options?: Parameters<typeof client.bank_transfer.migrate_account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bank_transfer.migrate_account.post>[0]
            options?: Parameters<typeof client.bank_transfer.migrate_account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bank_transfer.migrate_account.post(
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

export function getPostTransferMigrateAccountKey() {
  return ['transfer', '/transfer/migrate_account', 'POST'] as const
}

export function usePostTransferMigrateAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.migrate_account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.migrate_account.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.migrate_account.post>[0]
      options?: Parameters<typeof client.transfer.migrate_account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferMigrateAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.migrate_account.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.migrate_account.post>[0]
        options?: Parameters<typeof client.transfer.migrate_account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.migrate_account.post>[0]
            options?: Parameters<typeof client.transfer.migrate_account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.migrate_account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferIntentCreateKey() {
  return ['transfer', '/transfer/intent/create', 'POST'] as const
}

export function usePostTransferIntentCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.intent.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.intent.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.intent.create.post>[0]
      options?: Parameters<typeof client.transfer.intent.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferIntentCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.intent.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.intent.create.post>[0]
        options?: Parameters<typeof client.transfer.intent.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.intent.create.post>[0]
            options?: Parameters<typeof client.transfer.intent.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.intent.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferIntentGetKey() {
  return ['transfer', '/transfer/intent/get', 'POST'] as const
}

export function usePostTransferIntentGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.intent.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.intent.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.intent.get.post>[0]
      options?: Parameters<typeof client.transfer.intent.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferIntentGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.intent.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.intent.get.post>[0]
        options?: Parameters<typeof client.transfer.intent.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.intent.get.post>[0]
            options?: Parameters<typeof client.transfer.intent.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.intent.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRepaymentListKey() {
  return ['transfer', '/transfer/repayment/list', 'POST'] as const
}

export function usePostTransferRepaymentList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.repayment.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.repayment.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.repayment.list.post>[0]
      options?: Parameters<typeof client.transfer.repayment.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRepaymentListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.repayment.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.repayment.list.post>[0]
        options?: Parameters<typeof client.transfer.repayment.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.repayment.list.post>[0]
            options?: Parameters<typeof client.transfer.repayment.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.repayment.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRepaymentReturnListKey() {
  return ['transfer', '/transfer/repayment/return/list', 'POST'] as const
}

export function usePostTransferRepaymentReturnList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.repayment.return.list.post>[0]
      options?: Parameters<typeof client.transfer.repayment.return.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRepaymentReturnListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.repayment.return.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.repayment.return.list.post>[0]
        options?: Parameters<typeof client.transfer.repayment.return.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.repayment.return.list.post>[0]
            options?: Parameters<typeof client.transfer.repayment.return.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.repayment.return.list.post(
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

export function getPostTransferPlatformRequirementSubmitKey() {
  return ['transfer', '/transfer/platform/requirement/submit', 'POST'] as const
}

export function usePostTransferPlatformRequirementSubmit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.platform.requirement.submit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.platform.requirement.submit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.platform.requirement.submit.post>[0]
      options?: Parameters<typeof client.transfer.platform.requirement.submit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferPlatformRequirementSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.platform.requirement.submit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.platform.requirement.submit.post>[0]
        options?: Parameters<typeof client.transfer.platform.requirement.submit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.platform.requirement.submit.post>[0]
            options?: Parameters<typeof client.transfer.platform.requirement.submit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.platform.requirement.submit.post(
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

export function getPostTransferOriginatorCreateKey() {
  return ['transfer', '/transfer/originator/create', 'POST'] as const
}

export function usePostTransferOriginatorCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.originator.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.originator.create.post>[0]
      options?: Parameters<typeof client.transfer.originator.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferOriginatorCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.originator.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.originator.create.post>[0]
        options?: Parameters<typeof client.transfer.originator.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.originator.create.post>[0]
            options?: Parameters<typeof client.transfer.originator.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.originator.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferQuestionnaireCreateKey() {
  return ['transfer', '/transfer/questionnaire/create', 'POST'] as const
}

export function usePostTransferQuestionnaireCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.questionnaire.create.post>[0]
      options?: Parameters<typeof client.transfer.questionnaire.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferQuestionnaireCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.questionnaire.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.questionnaire.create.post>[0]
        options?: Parameters<typeof client.transfer.questionnaire.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.questionnaire.create.post>[0]
            options?: Parameters<typeof client.transfer.questionnaire.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.questionnaire.create.post(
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

export function getPostTransferDiligenceSubmitKey() {
  return ['transfer', '/transfer/diligence/submit', 'POST'] as const
}

export function usePostTransferDiligenceSubmit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.diligence.submit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.diligence.submit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.diligence.submit.post>[0]
      options?: Parameters<typeof client.transfer.diligence.submit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferDiligenceSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.diligence.submit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.diligence.submit.post>[0]
        options?: Parameters<typeof client.transfer.diligence.submit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.diligence.submit.post>[0]
            options?: Parameters<typeof client.transfer.diligence.submit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.diligence.submit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferDiligenceDocumentUploadKey() {
  return ['transfer', '/transfer/diligence/document/upload', 'POST'] as const
}

export function usePostTransferDiligenceDocumentUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.diligence.document.upload.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.diligence.document.upload.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.diligence.document.upload.post>[0]
      options?: Parameters<typeof client.transfer.diligence.document.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferDiligenceDocumentUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.diligence.document.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.diligence.document.upload.post>[0]
        options?: Parameters<typeof client.transfer.diligence.document.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.diligence.document.upload.post>[0]
            options?: Parameters<typeof client.transfer.diligence.document.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.diligence.document.upload.post(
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

export function getPostTransferOriginatorGetKey() {
  return ['transfer', '/transfer/originator/get', 'POST'] as const
}

export function usePostTransferOriginatorGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.originator.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.originator.get.post>[0]
      options?: Parameters<typeof client.transfer.originator.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferOriginatorGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.originator.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.originator.get.post>[0]
        options?: Parameters<typeof client.transfer.originator.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.originator.get.post>[0]
            options?: Parameters<typeof client.transfer.originator.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.originator.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferOriginatorListKey() {
  return ['transfer', '/transfer/originator/list', 'POST'] as const
}

export function usePostTransferOriginatorList<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.originator.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.originator.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.originator.list.post>[0]
      options?: Parameters<typeof client.transfer.originator.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferOriginatorListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.originator.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.originator.list.post>[0]
        options?: Parameters<typeof client.transfer.originator.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.originator.list.post>[0]
            options?: Parameters<typeof client.transfer.originator.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.originator.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRefundCreateKey() {
  return ['transfer', '/transfer/refund/create', 'POST'] as const
}

export function usePostTransferRefundCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.refund.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.refund.create.post>[0]
      options?: Parameters<typeof client.transfer.refund.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRefundCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.refund.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.refund.create.post>[0]
        options?: Parameters<typeof client.transfer.refund.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.refund.create.post>[0]
            options?: Parameters<typeof client.transfer.refund.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.refund.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferReturnRecoverKey() {
  return ['transfer', '/transfer/return/recover', 'POST'] as const
}

export function usePostTransferReturnRecover<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.return.recover.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.return.recover.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.return.recover.post>[0]
      options?: Parameters<typeof client.transfer.return.recover.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferReturnRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.return.recover.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.return.recover.post>[0]
        options?: Parameters<typeof client.transfer.return.recover.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.return.recover.post>[0]
            options?: Parameters<typeof client.transfer.return.recover.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.return.recover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRefundGetKey() {
  return ['transfer', '/transfer/refund/get', 'POST'] as const
}

export function usePostTransferRefundGet<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transfer.refund.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.refund.get.post>[0]
      options?: Parameters<typeof client.transfer.refund.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRefundGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transfer.refund.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.refund.get.post>[0]
        options?: Parameters<typeof client.transfer.refund.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.refund.get.post>[0]
            options?: Parameters<typeof client.transfer.refund.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.refund.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferRefundCancelKey() {
  return ['transfer', '/transfer/refund/cancel', 'POST'] as const
}

export function usePostTransferRefundCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.refund.cancel.post>[0]
      options?: Parameters<typeof client.transfer.refund.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferRefundCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.refund.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.refund.cancel.post>[0]
        options?: Parameters<typeof client.transfer.refund.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.refund.cancel.post>[0]
            options?: Parameters<typeof client.transfer.refund.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.refund.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransferPlatformOriginatorCreateKey() {
  return ['transfer', '/transfer/platform/originator/create', 'POST'] as const
}

export function usePostTransferPlatformOriginatorCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.platform.originator.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.platform.originator.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.platform.originator.create.post>[0]
      options?: Parameters<typeof client.transfer.platform.originator.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferPlatformOriginatorCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.platform.originator.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.platform.originator.create.post>[0]
        options?: Parameters<typeof client.transfer.platform.originator.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.platform.originator.create.post>[0]
            options?: Parameters<typeof client.transfer.platform.originator.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.platform.originator.create.post(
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

export function getPostTransferPlatformPersonCreateKey() {
  return ['transfer', '/transfer/platform/person/create', 'POST'] as const
}

export function usePostTransferPlatformPersonCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transfer.platform.person.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transfer.platform.person.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transfer.platform.person.create.post>[0]
      options?: Parameters<typeof client.transfer.platform.person.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferPlatformPersonCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transfer.platform.person.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transfer.platform.person.create.post>[0]
        options?: Parameters<typeof client.transfer.platform.person.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transfer.platform.person.create.post>[0]
            options?: Parameters<typeof client.transfer.platform.person.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transfer.platform.person.create.post(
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

export function getPostSandboxBankTransferSimulateKey() {
  return ['sandbox', '/sandbox/bank_transfer/simulate', 'POST'] as const
}

export function usePostSandboxBankTransferSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxBankTransferSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.bank_transfer.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.bank_transfer.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.bank_transfer.simulate.post(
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

export function getPostSandboxTransferSweepSimulateKey() {
  return ['sandbox', '/sandbox/transfer/sweep/simulate', 'POST'] as const
}

export function usePostSandboxTransferSweepSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferSweepSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.sweep.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.sweep.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.sweep.simulate.post(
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

export function getPostSandboxTransferSimulateKey() {
  return ['sandbox', '/sandbox/transfer/simulate', 'POST'] as const
}

export function usePostSandboxTransferSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.simulate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxTransferRefundSimulateKey() {
  return ['sandbox', '/sandbox/transfer/refund/simulate', 'POST'] as const
}

export function usePostSandboxTransferRefundSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.refund.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.refund.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.refund.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.refund.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferRefundSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.refund.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.refund.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.refund.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.refund.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.refund.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.refund.simulate.post(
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

export function getPostSandboxTransferLedgerSimulateAvailableKey() {
  return ['sandbox', '/sandbox/transfer/ledger/simulate_available', 'POST'] as const
}

export function usePostSandboxTransferLedgerSimulateAvailable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.ledger.simulate_available.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.ledger.simulate_available.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.ledger.simulate_available.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.ledger.simulate_available.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferLedgerSimulateAvailableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.ledger.simulate_available.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.ledger.simulate_available.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.ledger.simulate_available.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.ledger.simulate_available.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.ledger.simulate_available.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.ledger.simulate_available.post(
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

export function getPostSandboxTransferLedgerDepositSimulateKey() {
  return ['sandbox', '/sandbox/transfer/ledger/deposit/simulate', 'POST'] as const
}

export function usePostSandboxTransferLedgerDepositSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.ledger.deposit.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.ledger.deposit.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.ledger.deposit.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.ledger.deposit.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferLedgerDepositSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.ledger.deposit.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.ledger.deposit.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.ledger.deposit.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.ledger.deposit.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.ledger.deposit.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.ledger.deposit.simulate.post(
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

export function getPostSandboxTransferLedgerWithdrawSimulateKey() {
  return ['sandbox', '/sandbox/transfer/ledger/withdraw/simulate', 'POST'] as const
}

export function usePostSandboxTransferLedgerWithdrawSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferLedgerWithdrawSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.ledger.withdraw.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.ledger.withdraw.simulate.post(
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

export function getPostSandboxTransferFireWebhookKey() {
  return ['sandbox', '/sandbox/transfer/fire_webhook', 'POST'] as const
}

export function usePostSandboxTransferFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferFireWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.fire_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.fire_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.fire_webhook.post(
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

export function getPostSandboxTransferTestClockCreateKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/create', 'POST'] as const
}

export function usePostSandboxTransferTestClockCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferTestClockCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.test_clock.create.post(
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

export function getPostSandboxTransferTestClockAdvanceKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/advance', 'POST'] as const
}

export function usePostSandboxTransferTestClockAdvance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferTestClockAdvanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.advance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.advance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.test_clock.advance.post(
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

export function getPostSandboxTransferTestClockGetKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/get', 'POST'] as const
}

export function usePostSandboxTransferTestClockGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferTestClockGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.test_clock.get.post(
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

export function getPostSandboxTransferTestClockListKey() {
  return ['sandbox', '/sandbox/transfer/test_clock/list', 'POST'] as const
}

export function usePostSandboxTransferTestClockList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[0]
      options?: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxTransferTestClockListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.transfer.test_clock.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[0]
        options?: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[0]
            options?: Parameters<typeof client.sandbox.transfer.test_clock.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.transfer.test_clock.list.post(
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

export function getPostSandboxPaymentProfileResetLoginKey() {
  return ['sandbox', '/sandbox/payment_profile/reset_login', 'POST'] as const
}

export function usePostSandboxPaymentProfileResetLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[0]
      options?: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxPaymentProfileResetLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.payment_profile.reset_login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[0]
        options?: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[0]
            options?: Parameters<typeof client.sandbox.payment_profile.reset_login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.payment_profile.reset_login.post(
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

export function getPostSandboxPaymentSimulateKey() {
  return ['sandbox', '/sandbox/payment/simulate', 'POST'] as const
}

export function usePostSandboxPaymentSimulate<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.payment.simulate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.payment.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.payment.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.payment.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxPaymentSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.payment.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.payment.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.payment.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.payment.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.payment.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.payment.simulate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmployersSearchKey() {
  return ['employers', '/employers/search', 'POST'] as const
}

export function usePostEmployersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.employers.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.employers.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.employers.search.post>[0]
      options?: Parameters<typeof client.employers.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmployersSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.employers.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.employers.search.post>[0]
        options?: Parameters<typeof client.employers.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.employers.search.post>[0]
            options?: Parameters<typeof client.employers.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.employers.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIncomeVerificationCreateKey() {
  return ['income', '/income/verification/create', 'POST'] as const
}

export function usePostIncomeVerificationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.income.verification.create.post>[0]
      options?: Parameters<typeof client.income.verification.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIncomeVerificationCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.income.verification.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.income.verification.create.post>[0]
        options?: Parameters<typeof client.income.verification.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.income.verification.create.post>[0]
            options?: Parameters<typeof client.income.verification.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.income.verification.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIncomeVerificationPaystubsGetKey() {
  return ['income', '/income/verification/paystubs/get', 'POST'] as const
}

export function usePostIncomeVerificationPaystubsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.income.verification.paystubs.get.post>[0]
      options?: Parameters<typeof client.income.verification.paystubs.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIncomeVerificationPaystubsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.income.verification.paystubs.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.income.verification.paystubs.get.post>[0]
        options?: Parameters<typeof client.income.verification.paystubs.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.income.verification.paystubs.get.post>[0]
            options?: Parameters<typeof client.income.verification.paystubs.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.income.verification.paystubs.get.post(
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

export function getPostIncomeVerificationDocumentsDownloadKey() {
  return ['income', '/income/verification/documents/download', 'POST'] as const
}

export function usePostIncomeVerificationDocumentsDownload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.documents.download.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.documents.download.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.income.verification.documents.download.post>[0]
      options?: Parameters<typeof client.income.verification.documents.download.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIncomeVerificationDocumentsDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.income.verification.documents.download.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.income.verification.documents.download.post>[0]
        options?: Parameters<typeof client.income.verification.documents.download.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.income.verification.documents.download.post>[0]
            options?: Parameters<typeof client.income.verification.documents.download.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.income.verification.documents.download.post(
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

export function getPostIncomeVerificationTaxformsGetKey() {
  return ['income', '/income/verification/taxforms/get', 'POST'] as const
}

export function usePostIncomeVerificationTaxformsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.income.verification.taxforms.get.post>[0]
      options?: Parameters<typeof client.income.verification.taxforms.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIncomeVerificationTaxformsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.income.verification.taxforms.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.income.verification.taxforms.get.post>[0]
        options?: Parameters<typeof client.income.verification.taxforms.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.income.verification.taxforms.get.post>[0]
            options?: Parameters<typeof client.income.verification.taxforms.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.income.verification.taxforms.get.post(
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

export function getPostIncomeVerificationPrecheckKey() {
  return ['income', '/income/verification/precheck', 'POST'] as const
}

export function usePostIncomeVerificationPrecheck<
  TError = Exclude<
    Awaited<ReturnType<typeof client.income.verification.precheck.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.income.verification.precheck.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.income.verification.precheck.post>[0]
      options?: Parameters<typeof client.income.verification.precheck.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIncomeVerificationPrecheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.income.verification.precheck.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.income.verification.precheck.post>[0]
        options?: Parameters<typeof client.income.verification.precheck.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.income.verification.precheck.post>[0]
            options?: Parameters<typeof client.income.verification.precheck.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.income.verification.precheck.post(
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

export function getPostEmploymentVerificationGetKey() {
  return ['employment', '/employment/verification/get', 'POST'] as const
}

export function usePostEmploymentVerificationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.employment.verification.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.employment.verification.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.employment.verification.get.post>[0]
      options?: Parameters<typeof client.employment.verification.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmploymentVerificationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.employment.verification.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.employment.verification.get.post>[0]
        options?: Parameters<typeof client.employment.verification.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.employment.verification.get.post>[0]
            options?: Parameters<typeof client.employment.verification.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.employment.verification.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditAuditCopyTokenCreateKey() {
  return ['credit', '/credit/audit_copy_token/create', 'POST'] as const
}

export function usePostCreditAuditCopyTokenCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.audit_copy_token.create.post>[0]
      options?: Parameters<typeof client.credit.audit_copy_token.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditAuditCopyTokenCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.audit_copy_token.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.audit_copy_token.create.post>[0]
        options?: Parameters<typeof client.credit.audit_copy_token.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.audit_copy_token.create.post>[0]
            options?: Parameters<typeof client.credit.audit_copy_token.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.audit_copy_token.create.post(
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

export function getPostCreditAuditCopyTokenRemoveKey() {
  return ['credit', '/credit/audit_copy_token/remove', 'POST'] as const
}

export function usePostCreditAuditCopyTokenRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.audit_copy_token.remove.post>[0]
      options?: Parameters<typeof client.credit.audit_copy_token.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditAuditCopyTokenRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.audit_copy_token.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.audit_copy_token.remove.post>[0]
        options?: Parameters<typeof client.credit.audit_copy_token.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.audit_copy_token.remove.post>[0]
            options?: Parameters<typeof client.credit.audit_copy_token.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.audit_copy_token.remove.post(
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

export function getPostCreditAssetReportFreddieMacGetKey() {
  return ['credit', '/credit/asset_report/freddie_mac/get', 'POST'] as const
}

export function usePostCreditAssetReportFreddieMacGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[0]
      options?: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditAssetReportFreddieMacGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.asset_report.freddie_mac.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[0]
        options?: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[0]
            options?: Parameters<typeof client.credit.asset_report.freddie_mac.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.asset_report.freddie_mac.get.post(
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

export function getPostCreditFreddieMacReportsGetKey() {
  return ['credit', '/credit/freddie_mac/reports/get', 'POST'] as const
}

export function usePostCreditFreddieMacReportsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.freddie_mac.reports.get.post>[0]
      options?: Parameters<typeof client.credit.freddie_mac.reports.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditFreddieMacReportsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.freddie_mac.reports.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.freddie_mac.reports.get.post>[0]
        options?: Parameters<typeof client.credit.freddie_mac.reports.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.freddie_mac.reports.get.post>[0]
            options?: Parameters<typeof client.credit.freddie_mac.reports.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.freddie_mac.reports.get.post(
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

export function getPostBetaCreditV1BankEmploymentGetKey() {
  return ['beta', '/beta/credit/v1/bank_employment/get', 'POST'] as const
}

export function usePostBetaCreditV1BankEmploymentGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[0]
      options?: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaCreditV1BankEmploymentGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.credit.v1.bank_employment.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[0]
        options?: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[0]
            options?: Parameters<typeof client.beta.credit.v1.bank_employment.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.credit.v1.bank_employment.get.post(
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

export function getPostCreditBankIncomeGetKey() {
  return ['credit', '/credit/bank_income/get', 'POST'] as const
}

export function usePostCreditBankIncomeGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.bank_income.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.bank_income.get.post>[0]
      options?: Parameters<typeof client.credit.bank_income.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditBankIncomeGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.bank_income.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.bank_income.get.post>[0]
        options?: Parameters<typeof client.credit.bank_income.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.bank_income.get.post>[0]
            options?: Parameters<typeof client.credit.bank_income.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.bank_income.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditBankIncomePdfGetKey() {
  return ['credit', '/credit/bank_income/pdf/get', 'POST'] as const
}

export function usePostCreditBankIncomePdfGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.bank_income.pdf.get.post>[0]
      options?: Parameters<typeof client.credit.bank_income.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditBankIncomePdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.bank_income.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.bank_income.pdf.get.post>[0]
        options?: Parameters<typeof client.credit.bank_income.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.bank_income.pdf.get.post>[0]
            options?: Parameters<typeof client.credit.bank_income.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.bank_income.pdf.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditBankIncomeRefreshKey() {
  return ['credit', '/credit/bank_income/refresh', 'POST'] as const
}

export function usePostCreditBankIncomeRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.bank_income.refresh.post>[0]
      options?: Parameters<typeof client.credit.bank_income.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditBankIncomeRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.bank_income.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.bank_income.refresh.post>[0]
        options?: Parameters<typeof client.credit.bank_income.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.bank_income.refresh.post>[0]
            options?: Parameters<typeof client.credit.bank_income.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.bank_income.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditBankIncomeWebhookUpdateKey() {
  return ['credit', '/credit/bank_income/webhook/update', 'POST'] as const
}

export function usePostCreditBankIncomeWebhookUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_income.webhook.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_income.webhook.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.bank_income.webhook.update.post>[0]
      options?: Parameters<typeof client.credit.bank_income.webhook.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditBankIncomeWebhookUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.bank_income.webhook.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.bank_income.webhook.update.post>[0]
        options?: Parameters<typeof client.credit.bank_income.webhook.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.bank_income.webhook.update.post>[0]
            options?: Parameters<typeof client.credit.bank_income.webhook.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.bank_income.webhook.update.post(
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

export function getPostCreditPayrollIncomeParsingConfigUpdateKey() {
  return ['credit', '/credit/payroll_income/parsing_config/update', 'POST'] as const
}

export function usePostCreditPayrollIncomeParsingConfigUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.parsing_config.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.parsing_config.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.payroll_income.parsing_config.update.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.parsing_config.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditPayrollIncomeParsingConfigUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.payroll_income.parsing_config.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.payroll_income.parsing_config.update.post>[0]
        options?: Parameters<typeof client.credit.payroll_income.parsing_config.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.payroll_income.parsing_config.update.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.parsing_config.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.payroll_income.parsing_config.update.post(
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

export function getPostCreditBankStatementsUploadsGetKey() {
  return ['credit', '/credit/bank_statements/uploads/get', 'POST'] as const
}

export function usePostCreditBankStatementsUploadsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.bank_statements.uploads.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.bank_statements.uploads.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.bank_statements.uploads.get.post>[0]
      options?: Parameters<typeof client.credit.bank_statements.uploads.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditBankStatementsUploadsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.bank_statements.uploads.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.bank_statements.uploads.get.post>[0]
        options?: Parameters<typeof client.credit.bank_statements.uploads.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.bank_statements.uploads.get.post>[0]
            options?: Parameters<typeof client.credit.bank_statements.uploads.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.bank_statements.uploads.get.post(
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

export function getPostCreditPayrollIncomeGetKey() {
  return ['credit', '/credit/payroll_income/get', 'POST'] as const
}

export function usePostCreditPayrollIncomeGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.payroll_income.get.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditPayrollIncomeGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.payroll_income.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.payroll_income.get.post>[0]
        options?: Parameters<typeof client.credit.payroll_income.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.payroll_income.get.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.payroll_income.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditPayrollIncomeRiskSignalsGetKey() {
  return ['credit', '/credit/payroll_income/risk_signals/get', 'POST'] as const
}

export function usePostCreditPayrollIncomeRiskSignalsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.risk_signals.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.risk_signals.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.payroll_income.risk_signals.get.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.risk_signals.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditPayrollIncomeRiskSignalsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.payroll_income.risk_signals.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.payroll_income.risk_signals.get.post>[0]
        options?: Parameters<typeof client.credit.payroll_income.risk_signals.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.payroll_income.risk_signals.get.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.risk_signals.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.payroll_income.risk_signals.get.post(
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

export function getPostCreditPayrollIncomePrecheckKey() {
  return ['credit', '/credit/payroll_income/precheck', 'POST'] as const
}

export function usePostCreditPayrollIncomePrecheck<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.payroll_income.precheck.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.precheck.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditPayrollIncomePrecheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.payroll_income.precheck.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.payroll_income.precheck.post>[0]
        options?: Parameters<typeof client.credit.payroll_income.precheck.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.payroll_income.precheck.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.precheck.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.payroll_income.precheck.post(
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

export function getPostCreditEmploymentGetKey() {
  return ['credit', '/credit/employment/get', 'POST'] as const
}

export function usePostCreditEmploymentGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.employment.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.employment.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.employment.get.post>[0]
      options?: Parameters<typeof client.credit.employment.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditEmploymentGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.employment.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.employment.get.post>[0]
        options?: Parameters<typeof client.credit.employment.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.employment.get.post>[0]
            options?: Parameters<typeof client.credit.employment.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.employment.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditPayrollIncomeRefreshKey() {
  return ['credit', '/credit/payroll_income/refresh', 'POST'] as const
}

export function usePostCreditPayrollIncomeRefresh<
  TError = Exclude<
    Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.payroll_income.refresh.post>[0]
      options?: Parameters<typeof client.credit.payroll_income.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditPayrollIncomeRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.payroll_income.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.payroll_income.refresh.post>[0]
        options?: Parameters<typeof client.credit.payroll_income.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.payroll_income.refresh.post>[0]
            options?: Parameters<typeof client.credit.payroll_income.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.payroll_income.refresh.post(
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

export function getPostCreditRelayCreateKey() {
  return ['credit', '/credit/relay/create', 'POST'] as const
}

export function usePostCreditRelayCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.relay.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.relay.create.post>[0]
      options?: Parameters<typeof client.credit.relay.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditRelayCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.credit.relay.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.relay.create.post>[0]
        options?: Parameters<typeof client.credit.relay.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.relay.create.post>[0]
            options?: Parameters<typeof client.credit.relay.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.relay.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditRelayGetKey() {
  return ['credit', '/credit/relay/get', 'POST'] as const
}

export function usePostCreditRelayGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.relay.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.relay.get.post>[0]
      options?: Parameters<typeof client.credit.relay.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditRelayGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.credit.relay.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.relay.get.post>[0]
        options?: Parameters<typeof client.credit.relay.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.relay.get.post>[0]
            options?: Parameters<typeof client.credit.relay.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.relay.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditRelayPdfGetKey() {
  return ['credit', '/credit/relay/pdf/get', 'POST'] as const
}

export function usePostCreditRelayPdfGet<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.pdf.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.relay.pdf.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.relay.pdf.get.post>[0]
      options?: Parameters<typeof client.credit.relay.pdf.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditRelayPdfGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.relay.pdf.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.relay.pdf.get.post>[0]
        options?: Parameters<typeof client.credit.relay.pdf.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.relay.pdf.get.post>[0]
            options?: Parameters<typeof client.credit.relay.pdf.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.relay.pdf.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditRelayRefreshKey() {
  return ['credit', '/credit/relay/refresh', 'POST'] as const
}

export function usePostCreditRelayRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.relay.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.relay.refresh.post>[0]
      options?: Parameters<typeof client.credit.relay.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditRelayRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit.relay.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.relay.refresh.post>[0]
        options?: Parameters<typeof client.credit.relay.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.relay.refresh.post>[0]
            options?: Parameters<typeof client.credit.relay.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.relay.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditRelayRemoveKey() {
  return ['credit', '/credit/relay/remove', 'POST'] as const
}

export function usePostCreditRelayRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.relay.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.relay.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit.relay.remove.post>[0]
      options?: Parameters<typeof client.credit.relay.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditRelayRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.credit.relay.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit.relay.remove.post>[0]
        options?: Parameters<typeof client.credit.relay.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit.relay.remove.post>[0]
            options?: Parameters<typeof client.credit.relay.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit.relay.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxBankTransferFireWebhookKey() {
  return ['sandbox', '/sandbox/bank_transfer/fire_webhook', 'POST'] as const
}

export function usePostSandboxBankTransferFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxBankTransferFireWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.bank_transfer.fire_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[0]
        options?: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.bank_transfer.fire_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.bank_transfer.fire_webhook.post(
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

export function getPostSandboxIncomeFireWebhookKey() {
  return ['sandbox', '/sandbox/income/fire_webhook', 'POST'] as const
}

export function usePostSandboxIncomeFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.income.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.income.fire_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxIncomeFireWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.income.fire_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.income.fire_webhook.post>[0]
        options?: Parameters<typeof client.sandbox.income.fire_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.income.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.income.fire_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.income.fire_webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxBankIncomeFireWebhookKey() {
  return ['sandbox', '/sandbox/bank_income/fire_webhook', 'POST'] as const
}

export function usePostSandboxBankIncomeFireWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.bank_income.fire_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.bank_income.fire_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.bank_income.fire_webhook.post>[0]
      options?: Parameters<typeof client.sandbox.bank_income.fire_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxBankIncomeFireWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.bank_income.fire_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.bank_income.fire_webhook.post>[0]
        options?: Parameters<typeof client.sandbox.bank_income.fire_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.bank_income.fire_webhook.post>[0]
            options?: Parameters<typeof client.sandbox.bank_income.fire_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.bank_income.fire_webhook.post(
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

export function getPostSandboxCraCashflowUpdatesUpdateKey() {
  return ['sandbox', '/sandbox/cra/cashflow_updates/update', 'POST'] as const
}

export function usePostSandboxCraCashflowUpdatesUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.cra.cashflow_updates.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.cra.cashflow_updates.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.cra.cashflow_updates.update.post>[0]
      options?: Parameters<typeof client.sandbox.cra.cashflow_updates.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxCraCashflowUpdatesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.cra.cashflow_updates.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.cra.cashflow_updates.update.post>[0]
        options?: Parameters<typeof client.sandbox.cra.cashflow_updates.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.cra.cashflow_updates.update.post>[0]
            options?: Parameters<typeof client.sandbox.cra.cashflow_updates.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.cra.cashflow_updates.update.post(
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

export function getPostSandboxCraServicingSimulateKey() {
  return ['sandbox', '/sandbox/cra/servicing/simulate', 'POST'] as const
}

export function usePostSandboxCraServicingSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.cra.servicing.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.cra.servicing.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.cra.servicing.simulate.post>[0]
      options?: Parameters<typeof client.sandbox.cra.servicing.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxCraServicingSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.cra.servicing.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.cra.servicing.simulate.post>[0]
        options?: Parameters<typeof client.sandbox.cra.servicing.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.cra.servicing.simulate.post>[0]
            options?: Parameters<typeof client.sandbox.cra.servicing.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.cra.servicing.simulate.post(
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

export function getPostSandboxOauthSelectAccountsKey() {
  return ['sandbox', '/sandbox/oauth/select_accounts', 'POST'] as const
}

export function usePostSandboxOauthSelectAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.oauth.select_accounts.post>[0]
      options?: Parameters<typeof client.sandbox.oauth.select_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxOauthSelectAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sandbox.oauth.select_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.oauth.select_accounts.post>[0]
        options?: Parameters<typeof client.sandbox.oauth.select_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.oauth.select_accounts.post>[0]
            options?: Parameters<typeof client.sandbox.oauth.select_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.oauth.select_accounts.post(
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

export function getPostSignalEvaluateKey() {
  return ['signal', '/signal/evaluate', 'POST'] as const
}

export function usePostSignalEvaluate<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.evaluate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signal.evaluate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signal.evaluate.post>[0]
      options?: Parameters<typeof client.signal.evaluate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignalEvaluateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signal.evaluate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signal.evaluate.post>[0]
        options?: Parameters<typeof client.signal.evaluate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signal.evaluate.post>[0]
            options?: Parameters<typeof client.signal.evaluate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signal.evaluate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignalScheduleKey() {
  return ['signal', '/signal/schedule', 'POST'] as const
}

export function usePostSignalSchedule<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.schedule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signal.schedule.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signal.schedule.post>[0]
      options?: Parameters<typeof client.signal.schedule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignalScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signal.schedule.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signal.schedule.post>[0]
        options?: Parameters<typeof client.signal.schedule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signal.schedule.post>[0]
            options?: Parameters<typeof client.signal.schedule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signal.schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignalDecisionReportKey() {
  return ['signal', '/signal/decision/report', 'POST'] as const
}

export function usePostSignalDecisionReport<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.decision.report.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signal.decision.report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signal.decision.report.post>[0]
      options?: Parameters<typeof client.signal.decision.report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignalDecisionReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signal.decision.report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signal.decision.report.post>[0]
        options?: Parameters<typeof client.signal.decision.report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signal.decision.report.post>[0]
            options?: Parameters<typeof client.signal.decision.report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signal.decision.report.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignalReturnReportKey() {
  return ['signal', '/signal/return/report', 'POST'] as const
}

export function usePostSignalReturnReport<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.return.report.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signal.return.report.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signal.return.report.post>[0]
      options?: Parameters<typeof client.signal.return.report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignalReturnReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signal.return.report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signal.return.report.post>[0]
        options?: Parameters<typeof client.signal.return.report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signal.return.report.post>[0]
            options?: Parameters<typeof client.signal.return.report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signal.return.report.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignalPrepareKey() {
  return ['signal', '/signal/prepare', 'POST'] as const
}

export function usePostSignalPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.signal.prepare.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signal.prepare.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signal.prepare.post>[0]
      options?: Parameters<typeof client.signal.prepare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignalPrepareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signal.prepare.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signal.prepare.post>[0]
        options?: Parameters<typeof client.signal.prepare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signal.prepare.post>[0]
            options?: Parameters<typeof client.signal.prepare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signal.prepare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletCreateKey() {
  return ['wallet', '/wallet/create', 'POST'] as const
}

export function usePostWalletCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet.create.post>[0]
      options?: Parameters<typeof client.wallet.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet.create.post>[0]
        options?: Parameters<typeof client.wallet.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet.create.post>[0]
            options?: Parameters<typeof client.wallet.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletGetKey() {
  return ['wallet', '/wallet/get', 'POST'] as const
}

export function usePostWalletGet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet.get.post>[0]
      options?: Parameters<typeof client.wallet.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet.get.post>[0]
        options?: Parameters<typeof client.wallet.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet.get.post>[0]
            options?: Parameters<typeof client.wallet.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletListKey() {
  return ['wallet', '/wallet/list', 'POST'] as const
}

export function usePostWalletList<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet.list.post>[0]
      options?: Parameters<typeof client.wallet.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet.list.post>[0]
        options?: Parameters<typeof client.wallet.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet.list.post>[0]
            options?: Parameters<typeof client.wallet.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletTransactionExecuteKey() {
  return ['wallet', '/wallet/transaction/execute', 'POST'] as const
}

export function usePostWalletTransactionExecute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet.transaction.execute.post>[0]
      options?: Parameters<typeof client.wallet.transaction.execute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletTransactionExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wallet.transaction.execute.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet.transaction.execute.post>[0]
        options?: Parameters<typeof client.wallet.transaction.execute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet.transaction.execute.post>[0]
            options?: Parameters<typeof client.wallet.transaction.execute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.transaction.execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletTransactionGetKey() {
  return ['wallet', '/wallet/transaction/get', 'POST'] as const
}

export function usePostWalletTransactionGet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.transaction.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wallet.transaction.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet.transaction.get.post>[0]
      options?: Parameters<typeof client.wallet.transaction.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletTransactionGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wallet.transaction.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet.transaction.get.post>[0]
        options?: Parameters<typeof client.wallet.transaction.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet.transaction.get.post>[0]
            options?: Parameters<typeof client.wallet.transaction.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.transaction.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletTransactionListKey() {
  return ['wallet', '/wallet/transaction/list', 'POST'] as const
}

export function usePostWalletTransactionList<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.transaction.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wallet.transaction.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet.transaction.list.post>[0]
      options?: Parameters<typeof client.wallet.transaction.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletTransactionListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wallet.transaction.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet.transaction.list.post>[0]
        options?: Parameters<typeof client.wallet.transaction.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet.transaction.list.post>[0]
            options?: Parameters<typeof client.wallet.transaction.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet.transaction.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetaTransactionsRulesV1CreateKey() {
  return ['beta', '/beta/transactions/rules/v1/create', 'POST'] as const
}

export function usePostBetaTransactionsRulesV1Create<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.transactions.rules.v1.create.post>[0]
      options?: Parameters<typeof client.beta.transactions.rules.v1.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaTransactionsRulesV1CreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.transactions.rules.v1.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.transactions.rules.v1.create.post>[0]
        options?: Parameters<typeof client.beta.transactions.rules.v1.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.transactions.rules.v1.create.post>[0]
            options?: Parameters<typeof client.beta.transactions.rules.v1.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.transactions.rules.v1.create.post(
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

export function getPostBetaTransactionsRulesV1ListKey() {
  return ['beta', '/beta/transactions/rules/v1/list', 'POST'] as const
}

export function usePostBetaTransactionsRulesV1List<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.transactions.rules.v1.list.post>[0]
      options?: Parameters<typeof client.beta.transactions.rules.v1.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaTransactionsRulesV1ListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.transactions.rules.v1.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.transactions.rules.v1.list.post>[0]
        options?: Parameters<typeof client.beta.transactions.rules.v1.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.transactions.rules.v1.list.post>[0]
            options?: Parameters<typeof client.beta.transactions.rules.v1.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.transactions.rules.v1.list.post(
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

export function getPostBetaTransactionsRulesV1RemoveKey() {
  return ['beta', '/beta/transactions/rules/v1/remove', 'POST'] as const
}

export function usePostBetaTransactionsRulesV1Remove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[0]
      options?: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaTransactionsRulesV1RemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.transactions.rules.v1.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[0]
        options?: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[0]
            options?: Parameters<typeof client.beta.transactions.rules.v1.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.transactions.rules.v1.remove.post(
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

export function getPostBetaTransactionsUserInsightsV1GetKey() {
  return ['beta', '/beta/transactions/user_insights/v1/get', 'POST'] as const
}

export function usePostBetaTransactionsUserInsightsV1Get<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.transactions.user_insights.v1.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.transactions.user_insights.v1.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.transactions.user_insights.v1.get.post>[0]
      options?: Parameters<typeof client.beta.transactions.user_insights.v1.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaTransactionsUserInsightsV1GetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.transactions.user_insights.v1.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.transactions.user_insights.v1.get.post>[0]
        options?: Parameters<typeof client.beta.transactions.user_insights.v1.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.transactions.user_insights.v1.get.post>[0]
            options?: Parameters<typeof client.beta.transactions.user_insights.v1.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.transactions.user_insights.v1.get.post(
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

export function getPostBetaEwaReportV1GetKey() {
  return ['beta', '/beta/ewa_report/v1/get', 'POST'] as const
}

export function usePostBetaEwaReportV1Get<
  TError = Exclude<Awaited<ReturnType<typeof client.beta.ewa_report.v1.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.ewa_report.v1.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.ewa_report.v1.get.post>[0]
      options?: Parameters<typeof client.beta.ewa_report.v1.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaEwaReportV1GetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.ewa_report.v1.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.ewa_report.v1.get.post>[0]
        options?: Parameters<typeof client.beta.ewa_report.v1.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.ewa_report.v1.get.post>[0]
            options?: Parameters<typeof client.beta.ewa_report.v1.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.ewa_report.v1.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetaCashAdvanceIncomeInsightsV1GetKey() {
  return ['beta', '/beta/cash_advance/income_insights/v1/get', 'POST'] as const
}

export function usePostBetaCashAdvanceIncomeInsightsV1Get<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.cash_advance.income_insights.v1.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.cash_advance.income_insights.v1.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.cash_advance.income_insights.v1.get.post>[0]
      options?: Parameters<typeof client.beta.cash_advance.income_insights.v1.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaCashAdvanceIncomeInsightsV1GetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.cash_advance.income_insights.v1.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.cash_advance.income_insights.v1.get.post>[0]
        options?: Parameters<typeof client.beta.cash_advance.income_insights.v1.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.cash_advance.income_insights.v1.get.post>[0]
            options?: Parameters<typeof client.beta.cash_advance.income_insights.v1.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.cash_advance.income_insights.v1.get.post(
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

export function getPostBetaIssuesV1GetKey() {
  return ['beta', '/beta/issues/v1/get', 'POST'] as const
}

export function usePostBetaIssuesV1Get<
  TError = Exclude<Awaited<ReturnType<typeof client.beta.issues.v1.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beta.issues.v1.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.issues.v1.get.post>[0]
      options?: Parameters<typeof client.beta.issues.v1.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaIssuesV1GetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beta.issues.v1.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.issues.v1.get.post>[0]
        options?: Parameters<typeof client.beta.issues.v1.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.issues.v1.get.post>[0]
            options?: Parameters<typeof client.beta.issues.v1.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.issues.v1.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetaIssuesV1ListKey() {
  return ['beta', '/beta/issues/v1/list', 'POST'] as const
}

export function usePostBetaIssuesV1List<
  TError = Exclude<Awaited<ReturnType<typeof client.beta.issues.v1.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beta.issues.v1.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.issues.v1.list.post>[0]
      options?: Parameters<typeof client.beta.issues.v1.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaIssuesV1ListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beta.issues.v1.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.issues.v1.list.post>[0]
        options?: Parameters<typeof client.beta.issues.v1.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.issues.v1.list.post>[0]
            options?: Parameters<typeof client.beta.issues.v1.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.issues.v1.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetaIssuesV1MatchKey() {
  return ['beta', '/beta/issues/v1/match', 'POST'] as const
}

export function usePostBetaIssuesV1Match<
  TError = Exclude<Awaited<ReturnType<typeof client.beta.issues.v1.match.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beta.issues.v1.match.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.issues.v1.match.post>[0]
      options?: Parameters<typeof client.beta.issues.v1.match.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaIssuesV1MatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.issues.v1.match.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.issues.v1.match.post>[0]
        options?: Parameters<typeof client.beta.issues.v1.match.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.issues.v1.match.post>[0]
            options?: Parameters<typeof client.beta.issues.v1.match.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.issues.v1.match.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetaIssuesV1SubscribeKey() {
  return ['beta', '/beta/issues/v1/subscribe', 'POST'] as const
}

export function usePostBetaIssuesV1Subscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.beta.issues.v1.subscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.issues.v1.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.issues.v1.subscribe.post>[0]
      options?: Parameters<typeof client.beta.issues.v1.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaIssuesV1SubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.issues.v1.subscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.issues.v1.subscribe.post>[0]
        options?: Parameters<typeof client.beta.issues.v1.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.issues.v1.subscribe.post>[0]
            options?: Parameters<typeof client.beta.issues.v1.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.issues.v1.subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetaIssuesV1UnsubscribeKey() {
  return ['beta', '/beta/issues/v1/unsubscribe', 'POST'] as const
}

export function usePostBetaIssuesV1Unsubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.issues.v1.unsubscribe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.issues.v1.unsubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.issues.v1.unsubscribe.post>[0]
      options?: Parameters<typeof client.beta.issues.v1.unsubscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaIssuesV1UnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.issues.v1.unsubscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.issues.v1.unsubscribe.post>[0]
        options?: Parameters<typeof client.beta.issues.v1.unsubscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.issues.v1.unsubscribe.post>[0]
            options?: Parameters<typeof client.beta.issues.v1.unsubscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.issues.v1.unsubscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIssuesSearchKey() {
  return ['issues', '/issues/search', 'POST'] as const
}

export function usePostIssuesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.issues.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.issues.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.issues.search.post>[0]
      options?: Parameters<typeof client.issues.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIssuesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.issues.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.issues.search.post>[0]
        options?: Parameters<typeof client.issues.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.issues.search.post>[0]
            options?: Parameters<typeof client.issues.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.issues.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIssuesGetKey() {
  return ['issues', '/issues/get', 'POST'] as const
}

export function usePostIssuesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.issues.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.issues.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.issues.get.post>[0]
      options?: Parameters<typeof client.issues.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIssuesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.issues.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.issues.get.post>[0]
        options?: Parameters<typeof client.issues.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.issues.get.post>[0]
            options?: Parameters<typeof client.issues.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.issues.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIssuesSubscribeKey() {
  return ['issues', '/issues/subscribe', 'POST'] as const
}

export function usePostIssuesSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.issues.subscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.issues.subscribe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.issues.subscribe.post>[0]
      options?: Parameters<typeof client.issues.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIssuesSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.issues.subscribe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.issues.subscribe.post>[0]
        options?: Parameters<typeof client.issues.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.issues.subscribe.post>[0]
            options?: Parameters<typeof client.issues.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.issues.subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentProfileCreateKey() {
  return ['payment_profile', '/payment_profile/create', 'POST'] as const
}

export function usePostPaymentProfileCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_profile.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_profile.create.post>[0]
      options?: Parameters<typeof client.payment_profile.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentProfileCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_profile.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_profile.create.post>[0]
        options?: Parameters<typeof client.payment_profile.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_profile.create.post>[0]
            options?: Parameters<typeof client.payment_profile.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_profile.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentProfileGetKey() {
  return ['payment_profile', '/payment_profile/get', 'POST'] as const
}

export function usePostPaymentProfileGet<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_profile.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_profile.get.post>[0]
      options?: Parameters<typeof client.payment_profile.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentProfileGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payment_profile.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_profile.get.post>[0]
        options?: Parameters<typeof client.payment_profile.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_profile.get.post>[0]
            options?: Parameters<typeof client.payment_profile.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_profile.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentProfileRemoveKey() {
  return ['payment_profile', '/payment_profile/remove', 'POST'] as const
}

export function usePostPaymentProfileRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_profile.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_profile.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_profile.remove.post>[0]
      options?: Parameters<typeof client.payment_profile.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentProfileRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payment_profile.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_profile.remove.post>[0]
        options?: Parameters<typeof client.payment_profile.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_profile.remove.post>[0]
            options?: Parameters<typeof client.payment_profile.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_profile.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartnerCustomerCreateKey() {
  return ['partner', '/partner/customer/create', 'POST'] as const
}

export function usePostPartnerCustomerCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.partner.customer.create.post>[0]
      options?: Parameters<typeof client.partner.customer.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartnerCustomerCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partner.customer.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.partner.customer.create.post>[0]
        options?: Parameters<typeof client.partner.customer.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.partner.customer.create.post>[0]
            options?: Parameters<typeof client.partner.customer.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partner.customer.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartnerCustomerGetKey() {
  return ['partner', '/partner/customer/get', 'POST'] as const
}

export function usePostPartnerCustomerGet<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.partner.customer.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.partner.customer.get.post>[0]
      options?: Parameters<typeof client.partner.customer.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartnerCustomerGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partner.customer.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.partner.customer.get.post>[0]
        options?: Parameters<typeof client.partner.customer.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.partner.customer.get.post>[0]
            options?: Parameters<typeof client.partner.customer.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partner.customer.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartnerCustomerEnableKey() {
  return ['partner', '/partner/customer/enable', 'POST'] as const
}

export function usePostPartnerCustomerEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.enable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.enable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.partner.customer.enable.post>[0]
      options?: Parameters<typeof client.partner.customer.enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartnerCustomerEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partner.customer.enable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.partner.customer.enable.post>[0]
        options?: Parameters<typeof client.partner.customer.enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.partner.customer.enable.post>[0]
            options?: Parameters<typeof client.partner.customer.enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partner.customer.enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartnerCustomerRemoveKey() {
  return ['partner', '/partner/customer/remove', 'POST'] as const
}

export function usePostPartnerCustomerRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.partner.customer.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.partner.customer.remove.post>[0]
      options?: Parameters<typeof client.partner.customer.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartnerCustomerRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partner.customer.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.partner.customer.remove.post>[0]
        options?: Parameters<typeof client.partner.customer.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.partner.customer.remove.post>[0]
            options?: Parameters<typeof client.partner.customer.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partner.customer.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartnerCustomerOauthInstitutionsGetKey() {
  return ['partner', '/partner/customer/oauth_institutions/get', 'POST'] as const
}

export function usePostPartnerCustomerOauthInstitutionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[0]
      options?: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartnerCustomerOauthInstitutionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partner.customer.oauth_institutions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[0]
        options?: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[0]
            options?: Parameters<typeof client.partner.customer.oauth_institutions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partner.customer.oauth_institutions.get.post(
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

export function getPostBetaPartnerCustomerV1CreateKey() {
  return ['beta', '/beta/partner/customer/v1/create', 'POST'] as const
}

export function usePostBetaPartnerCustomerV1Create<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.partner.customer.v1.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.partner.customer.v1.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.partner.customer.v1.create.post>[0]
      options?: Parameters<typeof client.beta.partner.customer.v1.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaPartnerCustomerV1CreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.partner.customer.v1.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.partner.customer.v1.create.post>[0]
        options?: Parameters<typeof client.beta.partner.customer.v1.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.partner.customer.v1.create.post>[0]
            options?: Parameters<typeof client.beta.partner.customer.v1.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.partner.customer.v1.create.post(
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

export function getPostBetaPartnerCustomerV1GetKey() {
  return ['beta', '/beta/partner/customer/v1/get', 'POST'] as const
}

export function usePostBetaPartnerCustomerV1Get<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.partner.customer.v1.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.partner.customer.v1.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.partner.customer.v1.get.post>[0]
      options?: Parameters<typeof client.beta.partner.customer.v1.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaPartnerCustomerV1GetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.partner.customer.v1.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.partner.customer.v1.get.post>[0]
        options?: Parameters<typeof client.beta.partner.customer.v1.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.partner.customer.v1.get.post>[0]
            options?: Parameters<typeof client.beta.partner.customer.v1.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.partner.customer.v1.get.post(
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

export function getPostBetaPartnerCustomerV1UpdateKey() {
  return ['beta', '/beta/partner/customer/v1/update', 'POST'] as const
}

export function usePostBetaPartnerCustomerV1Update<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.partner.customer.v1.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.partner.customer.v1.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.partner.customer.v1.update.post>[0]
      options?: Parameters<typeof client.beta.partner.customer.v1.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaPartnerCustomerV1UpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.partner.customer.v1.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.partner.customer.v1.update.post>[0]
        options?: Parameters<typeof client.beta.partner.customer.v1.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.partner.customer.v1.update.post>[0]
            options?: Parameters<typeof client.beta.partner.customer.v1.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.partner.customer.v1.update.post(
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

export function getPostBetaPartnerCustomerV1EnableKey() {
  return ['beta', '/beta/partner/customer/v1/enable', 'POST'] as const
}

export function usePostBetaPartnerCustomerV1Enable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta.partner.customer.v1.enable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta.partner.customer.v1.enable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta.partner.customer.v1.enable.post>[0]
      options?: Parameters<typeof client.beta.partner.customer.v1.enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetaPartnerCustomerV1EnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta.partner.customer.v1.enable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta.partner.customer.v1.enable.post>[0]
        options?: Parameters<typeof client.beta.partner.customer.v1.enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta.partner.customer.v1.enable.post>[0]
            options?: Parameters<typeof client.beta.partner.customer.v1.enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta.partner.customer.v1.enable.post(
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

export function getPostFdxNotificationsKey() {
  return ['fdx', '/fdx/notifications', 'POST'] as const
}

export function usePostFdxNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fdx.notifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fdx.notifications.post>[0]
      options?: Parameters<typeof client.fdx.notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFdxNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fdx.notifications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fdx.notifications.post>[0]
        options?: Parameters<typeof client.fdx.notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fdx.notifications.post>[0]
            options?: Parameters<typeof client.fdx.notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fdx.notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFdxRecipientsKey() {
  return ['fdx', '/fdx/recipients'] as const
}

export function useGetFdxRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.recipients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fdx.recipients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fdx.recipients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFdxRecipientsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fdx.recipients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFdxRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.recipients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fdx.recipients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fdx.recipients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFdxRecipientsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fdx.recipients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFdxConsentsKey(options: Parameters<typeof client.fdx.consents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fdx', '/fdx/consents', keyArgs] as const
}

export function useGetFdxConsents<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.consents.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fdx.consents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fdx.consents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxConsentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fdx.consents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.consents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFdxConsents<
  TError = Exclude<Awaited<ReturnType<typeof client.fdx.consents.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fdx.consents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fdx.consents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxConsentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fdx.consents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.consents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFdxConsentsConsentIdRevocationKey(
  params: Parameters<typeof client.fdx.consents>[0],
) {
  return ['fdx', '/fdx/consents/{consentId}/revocation', params] as const
}

export function useGetFdxConsentsConsentIdRevocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.consents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxConsentsConsentIdRevocationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.consents(params).revocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFdxConsentsConsentIdRevocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.consents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxConsentsConsentIdRevocationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.consents(params).revocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFdxConsentsConsentIdRevocationKey() {
  return ['fdx', '/fdx/consents/{consentId}/revocation', 'PUT'] as const
}

export function usePutFdxConsentsConsentIdRevocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.consents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['put']>[0]
        options?: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFdxConsentsConsentIdRevocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['revocation']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['put']>[0]
        options?: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['put']>[0]
            options?: Parameters<ReturnType<typeof client.fdx.consents>['revocation']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fdx
          .consents(params)
          .revocation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFdxConsentsConsentIdKey(params: Parameters<typeof client.fdx.consents>[0]) {
  return ['fdx', '/fdx/consents/{consentId}', params] as const
}

export function useGetFdxConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.consents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fdx.consents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.consents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFdxConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.consents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fdx.consents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.consents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.consents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFdxRecipientRecipientIdKey(
  params: Parameters<typeof client.fdx.recipient>[0],
) {
  return ['fdx', '/fdx/recipient/{recipientId}', params] as const
}

export function useGetFdxRecipientRecipientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.recipient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.recipient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.recipient>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fdx.recipient>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxRecipientRecipientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.recipient>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.recipient(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFdxRecipientRecipientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fdx.recipient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fdx.recipient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.recipient>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fdx.recipient>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFdxRecipientRecipientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fdx.recipient>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fdx.recipient(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
