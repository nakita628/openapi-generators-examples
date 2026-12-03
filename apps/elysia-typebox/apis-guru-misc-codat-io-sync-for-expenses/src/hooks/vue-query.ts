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

export function getCompaniesCompanyIdSyncExpensesConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{companyId}/sync/expenses/config', toValue(params)] as const
}

export function getCompaniesCompanyIdSyncExpensesConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdSyncExpensesConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdSyncExpensesConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.config.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
        .companies(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
        .companies(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
        .companies(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/mappingOptions',
    toValue(params),
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesMappingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<
    ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.mappingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdSyncExpensesMappingOptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.mappingOptions.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/lastSuccessful/status',
    toValue(params),
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.companies
    >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs.lastSuccessful.status.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.syncs.lastSuccessful.status.get({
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

export function getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/latest/status',
    toValue(params),
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<
    ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs.latest.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdSyncExpensesSyncsLatestStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.syncs.latest.status.get({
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

export function getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/list/status',
    toValue(params),
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<
    ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs.list.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdSyncExpensesSyncsListStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.syncs.list.status.get({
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

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.syncs(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']
    >['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.syncs(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/transactions/{transactionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .sync.expenses.syncs(toValue(params2))
        .transactions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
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
                    ReturnType<typeof client.companies>['sync']['expenses']['syncs']
                  >['transactions']
                >['get']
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
                    ReturnType<typeof client.companies>['sync']['expenses']['syncs']
                  >['transactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .sync.expenses.syncs(toValue(params2))
          .transactions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
    >[0]
  >,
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
        .companies(toValue(params))
        .sync.expenses.syncs(toValue(params2))
        .transactions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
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
        { mutationFn?: unknown }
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
