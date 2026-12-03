import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createCompaniesCompanyIdReportsEnhancedBalanceSheetAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCompaniesCompanyIdReportsEnhancedCashFlowTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCompaniesCompanyIdReportsEnhancedInvoices<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdReportsEnhancedInvoicesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCompaniesCompanyIdReportsEnhancedProfitAndLossAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDataAssessAccountsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataAssessAccountsCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.assess.accounts.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataAssessAccountsCategoriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetails<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatus<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummaries<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdAssessExcel<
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
  params: () => Parameters<typeof client.data.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataCompaniesCompanyIdAssessExcelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdAssessExcelQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostDataCompaniesCompanyIdAssessExcel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.data.companies>['assess']['excel']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.data.companies>['assess']['excel']['post']
            >[1]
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
    const mutationDefaults = getPostDataCompaniesCompanyIdAssessExcelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdAssessExcelDownload<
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
  params: () => Parameters<typeof client.data.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdAssessExcelDownloadQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostDataCompaniesCompanyIdAssessExcelDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataCompaniesCompanyIdAssessExcelDownloadMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketing<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategories<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategories<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetention<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValue<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrders<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefunds<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenue<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheet<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLoss<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetrics<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrr<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcess<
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
  params: () => Parameters<typeof client.data.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.data.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}
