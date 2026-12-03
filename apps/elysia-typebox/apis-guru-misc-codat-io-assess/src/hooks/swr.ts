import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getDataKey() {
  return ['data'] as const
}

export function getGetCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedBalanceSheet/accounts',
    params,
    keyArgs,
  ] as const
}

export function useGetCompaniesCompanyIdReportsEnhancedBalanceSheetAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedBalanceSheet']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedBalanceSheet']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedBalanceSheet.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdReportsEnhancedBalanceSheetAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedBalanceSheet']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedBalanceSheet']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedBalanceSheet.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdReportsEnhancedCashFlowTransactionsKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedCashFlow/transactions',
    params,
    keyArgs,
  ] as const
}

export function useGetCompaniesCompanyIdReportsEnhancedCashFlowTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedCashFlow']['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedCashFlowTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedCashFlow']['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedCashFlow.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdReportsEnhancedCashFlowTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedCashFlow']['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedCashFlowTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedCashFlow']['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedCashFlow.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdReportsEnhancedInvoicesKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/reports/enhancedInvoices', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdReportsEnhancedInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedInvoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdReportsEnhancedInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedInvoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedProfitAndLoss/accounts',
    params,
    keyArgs,
  ] as const
}

export function useGetCompaniesCompanyIdReportsEnhancedProfitAndLossAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedProfitAndLoss']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedProfitAndLoss']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedProfitAndLoss.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdReportsEnhancedProfitAndLossAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedProfitAndLoss']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.companies
            >['reports']['enhancedProfitAndLoss']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .reports.enhancedProfitAndLoss.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataAssessAccountsCategoriesKey() {
  return ['data', '/data/assess/accounts/categories'] as const
}

export function useGetDataAssessAccountsCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.data.assess.accounts.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataAssessAccountsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.assess.accounts.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataAssessAccountsCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.data.assess.accounts.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataAssessAccountsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.assess.accounts.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/assess/dataTypes/{dataType}/dataIntegrity/details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.dataTypes(params2)
          .dataIntegrity.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.dataTypes(params2)
          .dataIntegrity.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
) {
  return [
    'data',
    '/data/companies/{companyId}/assess/dataTypes/{dataType}/dataIntegrity/status',
    params,
    params2,
  ] as const
}

export function useGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.dataTypes(params2)
          .dataIntegrity.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.dataTypes(params2)
          .dataIntegrity.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['summaries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/assess/dataTypes/{dataType}/dataIntegrity/summaries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummaries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['summaries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['summaries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['summaries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['summaries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.dataTypes(params2)
          .dataIntegrity.summaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummaries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['summaries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['summaries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['summaries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['dataTypes']
            >['dataIntegrity']['summaries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.dataTypes(params2)
          .dataIntegrity.summaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdAssessExcelKey(
  params: Parameters<typeof client.data.companies>[0],
  options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/companies/{companyId}/assess/excel', params, keyArgs] as const
}

export function useGetDataCompaniesCompanyIdAssessExcel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessExcelKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.companies(params).assess.excel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdAssessExcel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessExcelKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.companies(params).assess.excel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataCompaniesCompanyIdAssessExcelKey() {
  return ['data', '/data/companies/{companyId}/assess/excel', 'POST'] as const
}

export function usePostDataCompaniesCompanyIdAssessExcel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[0]
        options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataCompaniesCompanyIdAssessExcelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[0]
        options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.data.companies>['assess']['excel']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.data.companies>['assess']['excel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.data
          .companies(params)
          .assess.excel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdAssessExcelDownloadKey(
  params: Parameters<typeof client.data.companies>[0],
  options: Parameters<
    ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/companies/{companyId}/assess/excel/download', params, keyArgs] as const
}

export function useGetDataCompaniesCompanyIdAssessExcelDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessExcelDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.excel.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdAssessExcelDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdAssessExcelDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .assess.excel.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataCompaniesCompanyIdAssessExcelDownloadKey() {
  return ['data', '/data/companies/{companyId}/assess/excel/download', 'POST'] as const
}

export function usePostDataCompaniesCompanyIdAssessExcelDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataCompaniesCompanyIdAssessExcelDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.data
          .companies(params)
          .assess.excel.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['accountingMetrics']['marketing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accountingMetrics/marketing',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketing<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accountingMetrics']['marketing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accountingMetrics']['marketing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accountingMetrics']['marketing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accountingMetrics']['marketing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accountingMetrics.marketing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketing<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accountingMetrics']['marketing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accountingMetrics']['marketing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accountingMetrics']['marketing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accountingMetrics']['marketing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accountingMetrics.marketing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['accounts']['categories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/categories',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accounts']['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accounts']['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accounts.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accounts']['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accounts']['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accounts.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesKey() {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/categories',
    'PATCH',
  ] as const
}

export function usePatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accounts']['categories']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']['categories']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.data.companies>['connections']
          >['assess']['accounts']['categories']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.data.companies>['connections']
          >['assess']['accounts']['categories']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']['categories']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.data.companies>['connections']
          >['assess']['accounts']['categories']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.data.companies>['connections']
          >['assess']['accounts']['categories']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']['categories']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']['categories']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accounts.categories.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
) {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/{accountId}/categories',
    params,
    params2,
    params3,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']
            >['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
      >['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']
            >['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accounts(params3)
          .categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']
            >['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
      >['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']
            >['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accounts(params3)
          .categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesKey() {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/{accountId}/categories',
    'PATCH',
  ] as const
}

export function usePatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']
            >['categories']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']
          >['categories']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']
          >['categories']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.data.companies>['connections']
              >['assess']['accounts']
            >['categories']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']
          >['categories']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['accounts']
          >['categories']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.data.companies>['connections']
                >['assess']['accounts']
              >['categories']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.data.companies>['connections']
                >['assess']['accounts']
              >['categories']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.accounts(params3)
          .categories.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['customerRetention']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/commerceMetrics/customerRetention',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetention<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['customerRetention']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['customerRetention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['customerRetention']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['customerRetention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.customerRetention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetention<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['customerRetention']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['customerRetention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['customerRetention']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['customerRetention']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.customerRetention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['lifetimeValue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/commerceMetrics/lifetimeValue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['lifetimeValue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['lifetimeValue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['lifetimeValue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['lifetimeValue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.lifetimeValue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['lifetimeValue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['lifetimeValue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['lifetimeValue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['lifetimeValue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.lifetimeValue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['orders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/commerceMetrics/orders',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['orders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['orders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['orders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['orders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['refunds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/commerceMetrics/refunds',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['refunds']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['refunds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['refunds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['refunds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['refunds']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['refunds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['refunds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['refunds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['revenue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/commerceMetrics/revenue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['revenue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['revenue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.revenue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['revenue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['revenue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['commerceMetrics']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.commerceMetrics.revenue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['enhancedBalanceSheet']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/enhancedBalanceSheet',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedBalanceSheet']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedBalanceSheet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedBalanceSheet']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedBalanceSheet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.enhancedBalanceSheet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedBalanceSheet']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedBalanceSheet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedBalanceSheet']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedBalanceSheet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.enhancedBalanceSheet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['enhancedProfitAndLoss']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/enhancedProfitAndLoss',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLoss<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedProfitAndLoss']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedProfitAndLoss']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedProfitAndLoss']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedProfitAndLoss']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.enhancedProfitAndLoss.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLoss<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedProfitAndLoss']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedProfitAndLoss']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedProfitAndLoss']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['enhancedProfitAndLoss']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.enhancedProfitAndLoss.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['financialMetrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/financialMetrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['financialMetrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['financialMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['financialMetrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['financialMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.financialMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['financialMetrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['financialMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['financialMetrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['financialMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.financialMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
) {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/subscriptions/mrr',
    params,
    params2,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrr<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['mrr']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['mrr']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['mrr']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['mrr']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.subscriptions.mrr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrr<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['mrr']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['mrr']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['mrr']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['mrr']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.subscriptions.mrr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessKey(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
) {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/subscriptions/process',
    params,
    params2,
  ] as const
}

export function useGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['process']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['process']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.subscriptions.process.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['process']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['process']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.data.companies>['connections']
            >['assess']['subscriptions']['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data
          .companies(params)
          .connections(params2)
          .assess.subscriptions.process.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
