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

export function getCompaniesCompanyIdSyncExpensesConfigQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/config', params] as const
}

export function getCompaniesCompanyIdSyncExpensesConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesConfigQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdSyncExpensesConfigMutationKey() {
  return ['companies', '/companies/{companyId}/sync/expenses/config', 'POST'] as const
}

export function getPostCompaniesCompanyIdSyncExpensesConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdSyncExpensesConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdSyncExpensesConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdSyncExpensesConfigMutationOptions<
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

export function getPostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpenseMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/connections/partnerExpense',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['connections']['partnerExpense']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.companies
          >['sync']['expenses']['connections']['partnerExpense']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['connections']['partnerExpense']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['connections']['partnerExpense']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.connections.partnerExpense.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpense<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['connections']['partnerExpense']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['connections']['partnerExpense']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.companies
            >['sync']['expenses']['connections']['partnerExpense']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.companies
            >['sync']['expenses']['connections']['partnerExpense']['post']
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
    getPostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpenseMutationOptions<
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

export function getPostCompaniesCompanyIdSyncExpensesDataExpenseTransactionsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/data/expense-transactions',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdSyncExpensesDataExpenseTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['data']['expense-transactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.companies
          >['sync']['expenses']['data']['expense-transactions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['data']['expense-transactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['data']['expense-transactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdSyncExpensesDataExpenseTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.data['expense-transactions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdSyncExpensesDataExpenseTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['data']['expense-transactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['data']['expense-transactions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.companies
            >['sync']['expenses']['data']['expense-transactions']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.companies
            >['sync']['expenses']['data']['expense-transactions']['post']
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
    getPostCompaniesCompanyIdSyncExpensesDataExpenseTransactionsMutationOptions<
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

export function getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/mappingOptions', params] as const
}

export function getCompaniesCompanyIdSyncExpensesMappingOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<
    ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.mappingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesMappingOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesMappingOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesMappingOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesMappingOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdSyncExpensesSyncsMutationKey() {
  return ['companies', '/companies/{companyId}/sync/expenses/syncs', 'POST'] as const
}

export function getPostCompaniesCompanyIdSyncExpensesSyncsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdSyncExpensesSyncsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).sync.expenses.syncs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdSyncExpensesSyncs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdSyncExpensesSyncsMutationOptions<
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

export function getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/lastSuccessful/status',
    params,
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<
    ReturnType<
      typeof client.companies
    >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.companies
          >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs.lastSuccessful.status.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.companies
      >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.companies
        >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.companies
      >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/syncs/latest/status', params] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<
    ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.companies
          >['sync']['expenses']['syncs']['latest']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs.latest.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesSyncsLatestStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['syncs']['latest']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesSyncsLatestStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['syncs']['latest']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/syncs/list/status', params] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<
    ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs.list.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesSyncsListStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['syncs']['list']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesSyncsListStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['syncs']['list']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/status',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesSyncsSyncIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesSyncsSyncIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']
    >['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']
    >['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs(params2)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']
      >['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']
      >['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/transactions/{transactionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['sync']['expenses']['syncs']
            >['transactions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs(params2)
        .transactions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['sync']['expenses']['syncs']
                >['transactions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['sync']['expenses']['syncs']
                >['transactions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachmentsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/transactions/{transactionId}/attachments',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['sync']['expenses']['syncs']
            >['transactions']
          >['attachments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['attachments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['attachments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .sync.expenses.syncs(params2)
        .transactions(params3)
        .attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['syncs']
          >['transactions']
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['sync']['expenses']['syncs']
                >['transactions']
              >['attachments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['transactions']
            >['attachments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['transactions']
            >['attachments']['post']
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
    getPostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachmentsMutationOptions<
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
