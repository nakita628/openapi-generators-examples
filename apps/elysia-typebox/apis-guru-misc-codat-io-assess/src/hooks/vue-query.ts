import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getDataKey() {
  return ['data'] as const
}

export function getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedBalanceSheet/accounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedBalanceSheet']['accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.enhancedBalanceSheet.accounts.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdReportsEnhancedBalanceSheetAccountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.enhancedBalanceSheet.accounts.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedCashFlow/transactions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedCashFlow']['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.enhancedCashFlow.transactions.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdReportsEnhancedCashFlowTransactionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.enhancedCashFlow.transactions.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedInvoices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdReportsEnhancedInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.enhancedInvoices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['enhancedInvoices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdReportsEnhancedInvoicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.enhancedInvoices.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/enhancedProfitAndLoss/accounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['reports']['enhancedProfitAndLoss']['accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.enhancedProfitAndLoss.accounts.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdReportsEnhancedProfitAndLossAccountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.enhancedProfitAndLoss.accounts.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataAssessAccountsCategoriesQueryKey() {
  return ['data', '/data/assess/accounts/categories'] as const
}

export function getDataAssessAccountsCategoriesQueryOptions(
  options?: Parameters<typeof client.data.assess.accounts.categories.get>[0],
) {
  return {
    queryKey: getDataAssessAccountsCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.assess.accounts.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data.assess.accounts.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataAssessAccountsCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDataAssessAccountsCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.assess.accounts.categories.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .assess.dataTypes(toValue(params2))
        .dataIntegrity.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityDetailsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .assess.dataTypes(toValue(params2))
          .dataIntegrity.details.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
) {
  return [
    'data',
    '/data/companies/{companyId}/assess/dataTypes/{dataType}/dataIntegrity/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .assess.dataTypes(toValue(params2))
        .dataIntegrity.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegrityStatusQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .assess.dataTypes(toValue(params2))
          .dataIntegrity.status.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['assess']['dataTypes']
    >['dataIntegrity']['summaries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .assess.dataTypes(toValue(params2))
        .dataIntegrity.summaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data.companies>['assess']['dataTypes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdAssessDataTypesDataTypeDataIntegritySummariesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .assess.dataTypes(toValue(params2))
          .dataIntegrity.summaries.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdAssessExcelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/companies/{companyId}/assess/excel', toValue(params), keyArgs] as const
}

export function getDataCompaniesCompanyIdAssessExcelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options: Parameters<ReturnType<typeof client.data.companies>['assess']['excel']['get']>[0],
) {
  return {
    queryKey: computed(() => getDataCompaniesCompanyIdAssessExcelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .assess.excel.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.companies>['assess']['excel']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataCompaniesCompanyIdAssessExcelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDataCompaniesCompanyIdAssessExcelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .assess.excel.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>) {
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
      const { data, error } = await client.data
        .companies(toValue(params))
        .assess.excel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data',
    '/data/companies/{companyId}/assess/excel/download',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdAssessExcelDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataCompaniesCompanyIdAssessExcelDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .assess.excel.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.data.companies>['assess']['excel']['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataCompaniesCompanyIdAssessExcelDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdAssessExcelDownloadQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .assess.excel.download.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>) {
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
        .companies(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['accountingMetrics']['marketing']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.accountingMetrics.marketing.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountingMetricsMarketingQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.accountingMetrics.marketing.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['accounts']['categories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.accounts.categories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsCategoriesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.accounts.categories.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
        .companies(toValue(params))
        .connections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >[0]
  >,
) {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/accounts/{accountId}/categories',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >['categories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.accounts(toValue(params3))
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessAccountsAccountIdCategoriesQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.accounts(toValue(params3))
          .categories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >[0]
  >,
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
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.accounts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.data.companies>['connections']>['assess']['accounts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['customerRetention']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.commerceMetrics.customerRetention.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsCustomerRetentionQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.commerceMetrics.customerRetention.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['lifetimeValue']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.commerceMetrics.lifetimeValue.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsLifetimeValueQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.commerceMetrics.lifetimeValue.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['orders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.commerceMetrics.orders.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsOrdersQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.commerceMetrics.orders.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['refunds']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.commerceMetrics.refunds.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRefundsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.commerceMetrics.refunds.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['commerceMetrics']['revenue']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.commerceMetrics.revenue.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessCommerceMetricsRevenueQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.commerceMetrics.revenue.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['enhancedBalanceSheet']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.enhancedBalanceSheet.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedBalanceSheetQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.enhancedBalanceSheet.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['enhancedProfitAndLoss']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.enhancedProfitAndLoss.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessEnhancedProfitAndLossQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.enhancedProfitAndLoss.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['financialMetrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.financialMetrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessFinancialMetricsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.financialMetrics.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
) {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/subscriptions/mrr',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['subscriptions']['mrr']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.subscriptions.mrr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsMrrQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.subscriptions.mrr.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
) {
  return [
    'data',
    '/data/companies/{companyId}/connections/{connectionId}/assess/subscriptions/process',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.data.companies>['connections']
    >['assess']['subscriptions']['process']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .companies(toValue(params))
        .connections(toValue(params2))
        .assess.subscriptions.process.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataCompaniesCompanyIdConnectionsConnectionIdAssessSubscriptionsProcessQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .companies(toValue(params))
          .connections(toValue(params2))
          .assess.subscriptions.process.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
