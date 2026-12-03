import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getGetCompaniesCompanyIdSyncExpensesConfigKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/config', params] as const
}

export function useGetCompaniesCompanyIdSyncExpensesConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdSyncExpensesConfigKey() {
  return ['companies', '/companies/{companyId}/sync/expenses/config', 'POST'] as const
}

export function usePostCompaniesCompanyIdSyncExpensesConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdSyncExpensesConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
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
              ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['sync']['expenses']['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpenseKey() {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/connections/partnerExpense',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdSyncExpensesConnectionsPartnerExpenseKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['connections']['partnerExpense']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['connections']['partnerExpense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.connections.partnerExpense.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdSyncExpensesDataExpenseTransactionsKey() {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/data/expense-transactions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdSyncExpensesDataExpenseTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.companies
              >['sync']['expenses']['data']['expense-transactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.companies
              >['sync']['expenses']['data']['expense-transactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.data['expense-transactions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesMappingOptionsKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/mappingOptions', params] as const
}

export function useGetCompaniesCompanyIdSyncExpensesMappingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesMappingOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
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
          .sync.expenses.mappingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesMappingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesMappingOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.companies>['sync']['expenses']['mappingOptions']['get']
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
          .sync.expenses.mappingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdSyncExpensesSyncsKey() {
  return ['companies', '/companies/{companyId}/sync/expenses/syncs', 'POST'] as const
}

export function usePostCompaniesCompanyIdSyncExpensesSyncs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdSyncExpensesSyncsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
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
              ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['sync']['expenses']['syncs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.syncs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusKey(
  params: Parameters<typeof client.companies>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/lastSuccessful/status',
    params,
  ] as const
}

export function useGetCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.companies
      >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusKey(params)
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
            >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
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
          .sync.expenses.syncs.lastSuccessful.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.companies
      >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsLastSuccessfulStatusKey(params)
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
            >['sync']['expenses']['syncs']['lastSuccessful']['status']['get']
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
          .sync.expenses.syncs.lastSuccessful.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesSyncsLatestStatusKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/syncs/latest/status', params] as const
}

export function useGetCompaniesCompanyIdSyncExpensesSyncsLatestStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsLatestStatusKey(params)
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
            >['sync']['expenses']['syncs']['latest']['status']['get']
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
          .sync.expenses.syncs.latest.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesSyncsLatestStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['latest']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsLatestStatusKey(params)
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
            >['sync']['expenses']['syncs']['latest']['status']['get']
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
          .sync.expenses.syncs.latest.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesSyncsListStatusKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/sync/expenses/syncs/list/status', params] as const
}

export function useGetCompaniesCompanyIdSyncExpensesSyncsListStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsListStatusKey(params)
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
            >['sync']['expenses']['syncs']['list']['status']['get']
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
          .sync.expenses.syncs.list.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesSyncsListStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.companies>['sync']['expenses']['syncs']['list']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsListStatusKey(params)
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
            >['sync']['expenses']['syncs']['list']['status']['get']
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
          .sync.expenses.syncs.list.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusKey(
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

export function useGetCompaniesCompanyIdSyncExpensesSyncsSyncIdStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.syncs(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesSyncsSyncIdStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.syncs(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsKey(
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

export function useGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactions<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']
      >['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsKey(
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
              ReturnType<typeof client.companies>['sync']['expenses']['syncs']
            >['transactions']['get']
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
          .sync.expenses.syncs(params2)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactions<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['sync']['expenses']['syncs']
      >['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsKey(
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
              ReturnType<typeof client.companies>['sync']['expenses']['syncs']
            >['transactions']['get']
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
          .sync.expenses.syncs(params2)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdKey(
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

export function useGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdKey(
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
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['transactions']
            >['get']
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
          .sync.expenses.syncs(params2)
          .transactions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdKey(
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
                ReturnType<typeof client.companies>['sync']['expenses']['syncs']
              >['transactions']
            >['get']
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
          .sync.expenses.syncs(params2)
          .transactions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachmentsKey() {
  return [
    'companies',
    '/companies/{companyId}/sync/expenses/syncs/{syncId}/transactions/{transactionId}/attachments',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['sync']['expenses']['syncs']>['transactions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCompaniesCompanyIdSyncExpensesSyncsSyncIdTransactionsTransactionIdAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .sync.expenses.syncs(params2)
          .transactions(params3)
          .attachments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
