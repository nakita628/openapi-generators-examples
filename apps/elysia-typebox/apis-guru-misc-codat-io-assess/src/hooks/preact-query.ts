import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getDataKey() {
  return ['data'] as const
}

export function getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey(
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

export function getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.enhancedBalanceSheet.accounts.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdReportsEnhancedBalanceSheetAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdReportsEnhancedBalanceSheetAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey(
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

export function getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.enhancedCashFlow.transactions.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdReportsEnhancedCashFlowTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdReportsEnhancedCashFlowTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/reports/enhancedInvoices', params, keyArgs] as const
}

export function getCompaniesCompanyIdReportsEnhancedInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.enhancedInvoices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdReportsEnhancedInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedInvoicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdReportsEnhancedInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedInvoicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey(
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

export function getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.enhancedProfitAndLoss.accounts.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdReportsEnhancedProfitAndLossAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdReportsEnhancedProfitAndLossAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataAssessAccountsCategoriesQueryKey() {
  return ['data', '/data/assess/accounts/categories'] as const
}

export function getDataAssessAccountsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.data.assess.accounts.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataAssessAccountsCategoriesQueryKey>
  >({
    queryKey: getDataAssessAccountsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.assess.accounts.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataAssessAccountsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataAssessAccountsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.assess.accounts.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataAssessAccountsCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataAssessAccountsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataAssessAccountsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.assess.accounts.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataAssessAccountsCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey(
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

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['details']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['details']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey>
  >({
    queryKey: getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .assess.dataTypes(params2)
        .dataIntegrity.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['details']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['details']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey(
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

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['status']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey>
  >({
    queryKey: getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .assess.dataTypes(params2)
        .dataIntegrity.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey(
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

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['summaries']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['summaries']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .assess.dataTypes(params2)
        .dataIntegrity.summaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummaries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['summaries']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['summaries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummaries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['assess']['dataTypes']
        >['dataIntegrity']['summaries']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['assess']['dataTypes']
      >['dataIntegrity']['summaries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessExcelQueryKey(
  params: Parameters<typeof client.data.companies>[0],
  options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/companies/{companyId}/assess/excel', params, keyArgs] as const
}

export function getDataCompaniesCompanyIdAssessExcelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataCompaniesCompanyIdAssessExcelQueryKey>
  >({
    queryKey: getDataCompaniesCompanyIdAssessExcelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .assess.excel.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdAssessExcel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataCompaniesCompanyIdAssessExcelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdAssessExcelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdAssessExcel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataCompaniesCompanyIdAssessExcelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdAssessExcelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDataCompaniesCompanyIdAssessExcelMutationKey() {
  return ['data', '/data/companies/{companyId}/assess/excel', 'POST'] as const
}

export function getPostDataCompaniesCompanyIdAssessExcelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[0]
      options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataCompaniesCompanyIdAssessExcelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data.companies(params).assess.excel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataCompaniesCompanyIdAssessExcel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.data.companies>['assess']['excel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataCompaniesCompanyIdAssessExcelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessExcelDownloadQueryKey(
  params: Parameters<typeof client.data.companies>[0],
  options: Parameters<
    ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/companies/{companyId}/assess/excel/download', params, keyArgs] as const
}

export function getDataCompaniesCompanyIdAssessExcelDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: Parameters<
    ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataCompaniesCompanyIdAssessExcelDownloadQueryKey>
  >({
    queryKey: getDataCompaniesCompanyIdAssessExcelDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .assess.excel.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdAssessExcelDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataCompaniesCompanyIdAssessExcelDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdAssessExcelDownloadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdAssessExcelDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataCompaniesCompanyIdAssessExcelDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdAssessExcelDownloadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDataCompaniesCompanyIdAssessExcelDownloadMutationKey() {
  return ['data', '/data/companies/{companyId}/assess/excel/download', 'POST'] as const
}

export function getPostDataCompaniesCompanyIdAssessExcelDownloadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataCompaniesCompanyIdAssessExcelDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data
        .companies(params)
        .assess.excel.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataCompaniesCompanyIdAssessExcelDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataCompaniesCompanyIdAssessExcelDownloadMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accountingMetrics']['marketing']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['accountingMetrics']['marketing']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey
    >
  >({
    queryKey:
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.accountingMetrics.marketing.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketing<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accountingMetrics']['marketing']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accountingMetrics']['marketing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketing<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accountingMetrics']['marketing']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accountingMetrics']['marketing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accounts']['categories']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['accounts']['categories']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.accounts.categories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accounts']['categories']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accounts']['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['accounts']['categories']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['accounts']['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesMutationKey() {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/categories',
    'PATCH',
  ] as const
}

export function getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.accounts.categories.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >['categories']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey
    >
  >({
    queryKey:
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.accounts(params3)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
      >['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
      >['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesMutationKey() {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/{accountId}/categories',
    'PATCH',
  ] as const
}

export function getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
        >['categories']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.accounts(params3)
        .categories.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data.companies>[0],
  params2: Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['customerRetention']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['customerRetention']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey
    >
  >({
    queryKey:
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.commerceMetrics.customerRetention.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetention<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['customerRetention']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['customerRetention']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetention<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['customerRetention']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['customerRetention']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['lifetimeValue']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['lifetimeValue']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey
    >
  >({
    queryKey:
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.commerceMetrics.lifetimeValue.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['lifetimeValue']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['lifetimeValue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['lifetimeValue']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['lifetimeValue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['orders']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['orders']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.commerceMetrics.orders.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['orders']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['orders']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['refunds']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['refunds']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.commerceMetrics.refunds.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefunds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['refunds']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['refunds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefunds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['refunds']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['refunds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['revenue']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['revenue']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.commerceMetrics.revenue.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['revenue']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['revenue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['commerceMetrics']['revenue']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['commerceMetrics']['revenue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedBalanceSheet']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['enhancedBalanceSheet']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.enhancedBalanceSheet.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheet<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedBalanceSheet']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedBalanceSheet']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheet<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedBalanceSheet']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedBalanceSheet']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedProfitAndLoss']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['enhancedProfitAndLoss']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.enhancedProfitAndLoss.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLoss<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedProfitAndLoss']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedProfitAndLoss']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLoss<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['enhancedProfitAndLoss']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['enhancedProfitAndLoss']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['financialMetrics']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['financialMetrics']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.financialMetrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['financialMetrics']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['financialMetrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['financialMetrics']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['financialMetrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['mrr']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['subscriptions']['mrr']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.subscriptions.mrr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrr<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['mrr']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['mrr']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrr<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['mrr']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['mrr']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey(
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

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['process']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['subscriptions']['process']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey
    >
  >({
    queryKey: getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .companies(params)
        .connections(params2)
        .assess.subscriptions.process.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['process']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['process']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.data.companies>['connections']
        >['assess']['subscriptions']['process']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.data.companies>['connections']
      >['assess']['subscriptions']['process']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
