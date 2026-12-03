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

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['accountTransactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/accountTransactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['accountTransactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.accountTransactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['accountTransactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['accountTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['accountTransactions']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['accountTransactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['accountTransactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.accountTransactions.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/accountTransactions/{accountTransactionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.accountTransactions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['data']['accountTransactions']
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
            ReturnType<typeof client.companies>['connections']
          >['data']['accountTransactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['accountTransactions']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['accountTransactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['accountTransactions']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.accountTransactions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bankAccounts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.bankAccounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataBankAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['bankAccounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['bankAccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['bankAccounts']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['bankAccounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.bankAccounts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bankAccounts/{accountId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.bankAccounts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['bankAccounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.bankAccounts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >['bankTransactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bankAccounts/{accountId}/bankTransactions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >['bankTransactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.bankAccounts(toValue(params3))
        .bankTransactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
        >['bankTransactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
        >['bankTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.companies>['connections']
                  >['data']['bankAccounts']
                >['bankTransactions']['get']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['bankAccounts']
                >['bankTransactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.bankAccounts(toValue(params3))
          .bankTransactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.bills(toValue(params3))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
        >['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
        >['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                >['attachments']['get']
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
                  ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.bills(toValue(params3))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments/{attachmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.bills(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
          >['attachments']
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
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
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
                    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                  >['attachments']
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
                    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
        >['attachments']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.bills(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments/{attachmentId}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.bills(toValue(params3))
        .attachments(toValue(params4))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
          >['attachments']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
          >['attachments']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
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
                    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                  >['attachments']
                >['download']['get']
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
                    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
        >['attachments']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.bills(toValue(params3))
          .attachments(toValue(params4))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/customers/{customerId}/attachments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.customers(toValue(params3))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
        >['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
        >['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['customers']
                >['attachments']['get']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['customers']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.customers(toValue(params3))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/customers/{customerId}/attachments/{attachmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.customers(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
          >['attachments']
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
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['customers']
                  >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['customers']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
        >['attachments']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.customers(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/customers/{customerId}/attachments/{attachmentId}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.customers(toValue(params3))
        .attachments(toValue(params4))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
          >['attachments']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
          >['attachments']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['customers']
                  >['attachments']
                >['download']['get']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['customers']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
        >['attachments']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.customers(toValue(params3))
          .attachments(toValue(params4))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directCosts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectCosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['directCosts']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['directCosts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directCosts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directCosts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directCosts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directCosts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directCosts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directCosts(toValue(params3))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
        >['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
        >['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directCosts']
                >['attachments']['get']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directCosts']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directCosts(toValue(params3))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments/{attachmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directCosts(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
          >['attachments']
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
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directCosts']
                  >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directCosts']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
        >['attachments']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directCosts(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments/{attachmentId}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directCosts(toValue(params3))
        .attachments(toValue(params4))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
          >['attachments']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
          >['attachments']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directCosts']
                  >['attachments']
                >['download']['get']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directCosts']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
        >['attachments']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directCosts(toValue(params3))
          .attachments(toValue(params4))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directIncomes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['directIncomes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['directIncomes']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['directIncomes']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['directIncomes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directIncomes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directIncomes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directIncomes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directIncomes']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directIncomes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}/attachments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directIncomes(toValue(params3))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
        >['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
        >['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directIncomes']
                >['attachments']['get']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directIncomes']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directIncomes(toValue(params3))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}/attachments/{attachmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directIncomes(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
          >['attachments']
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
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directIncomes']
                  >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directIncomes']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
        >['attachments']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directIncomes(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}/attachments/{attachmentId}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.directIncomes(toValue(params3))
        .attachments(toValue(params4))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
          >['attachments']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
          >['attachments']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directIncomes']
                  >['attachments']
                >['download']['get']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['directIncomes']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
        >['attachments']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.directIncomes(toValue(params3))
          .attachments(toValue(params4))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.invoices(toValue(params3))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
        >['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
        >['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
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
                  ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
                >['attachments']['get']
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
                  ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.invoices(toValue(params3))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments/{attachmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.invoices(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
          >['attachments']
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
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['invoices']
                  >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['invoices']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
        >['attachments']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.invoices(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments/{attachmentId}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.invoices(toValue(params3))
        .attachments(toValue(params4))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
          >['attachments']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
          >['attachments']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['invoices']
                  >['attachments']
                >['download']['get']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['invoices']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
        >['attachments']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.invoices(toValue(params3))
          .attachments(toValue(params4))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/suppliers/{supplierId}/attachments',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.suppliers(toValue(params3))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
        >['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
        >['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['suppliers']
                >['attachments']['get']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['suppliers']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.suppliers(toValue(params3))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/suppliers/{supplierId}/attachments/{attachmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.suppliers(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
          >['attachments']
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
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['suppliers']
                  >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['suppliers']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
        >['attachments']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.suppliers(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/suppliers/{supplierId}/attachments/{attachmentId}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.suppliers(toValue(params3))
        .attachments(toValue(params4))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
          >['attachments']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
          >['attachments']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['suppliers']
                  >['attachments']
                >['download']['get']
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
                    ReturnType<
                      ReturnType<typeof client.companies>['connections']
                    >['data']['suppliers']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
        >['attachments']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.suppliers(toValue(params3))
          .attachments(toValue(params4))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/transfers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.transfers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataTransfers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['transfers']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['transfers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.transfers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/transfers/{transferId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data.transfers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['transfers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['transfers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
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
        getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data.transfers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bankAccounts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.bankAccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['bankAccounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['bankAccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['bankAccounts']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['bankAccounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['bankAccounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.bankAccounts.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bankAccounts/{accountId}/bankTransactions',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
    >['bankTransactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.bankAccounts(toValue(params3))
        .bankTransactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
        >['bankTransactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
        >['bankTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['options']['bankAccounts']
                >['bankTransactions']['get']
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
                    ReturnType<typeof client.companies>['connections']
                  >['options']['bankAccounts']
                >['bankTransactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.bankAccounts(toValue(params3))
          .bankTransactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/billCreditNotes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['billCreditNotes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.billCreditNotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['billCreditNotes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['billCreditNotes']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['billCreditNotes']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['billCreditNotes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['billCreditNotes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.billCreditNotes.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/billPayments',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['billPayments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.billPayments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsBillPayments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['billPayments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['billPayments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['billPayments']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['billPayments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['billPayments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.billPayments.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bills',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.bills.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsBills<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['bills']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['bills']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.bills.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/chartOfAccounts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['chartOfAccounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.chartOfAccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['chartOfAccounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['chartOfAccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['chartOfAccounts']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['chartOfAccounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['chartOfAccounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.chartOfAccounts.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/creditNotes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['creditNotes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.creditNotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['creditNotes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['creditNotes']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['creditNotes']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['creditNotes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['creditNotes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.creditNotes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/customers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['customers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsCustomers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['customers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['customers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['customers']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['customers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['customers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.customers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/directCosts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['directCosts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.directCosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['directCosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['directCosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['directCosts']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['directCosts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['directCosts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.directCosts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/directIncomes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['directIncomes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.directIncomes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['directIncomes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['directIncomes']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['directIncomes']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['directIncomes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['directIncomes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.directIncomes.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/invoices',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['invoices']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsInvoices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['invoices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['invoices']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['invoices']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['invoices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['invoices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/items',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['items']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['items']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/journalEntries',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['journalEntries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.journalEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['journalEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['journalEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['journalEntries']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['journalEntries']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['journalEntries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.journalEntries.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/journals',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['journals']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.journals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsJournals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['journals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['journals']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['journals']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['journals']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['journals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.journals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/payments',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['payments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsPayments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['payments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['payments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['payments']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['payments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/purchaseOrders',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['purchaseOrders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.purchaseOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['purchaseOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['purchaseOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['purchaseOrders']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['purchaseOrders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['purchaseOrders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.purchaseOrders.get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/suppliers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['suppliers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.suppliers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['suppliers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['suppliers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['suppliers']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['suppliers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['suppliers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.suppliers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/transfers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['transfers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .options.transfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdOptionsTransfers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['transfers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['options']['transfers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['options']['transfers']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['options']['transfers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['transfers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .options.transfers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushAccountsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/accounts',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['accounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['accounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['accounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['accounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['accounts']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushAccountsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bankAccounts',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['bankAccounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['bankAccounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['bankAccounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['bankAccounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bankAccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBankAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['bankAccounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['bankAccounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['bankAccounts']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bankAccounts/{accountId}/bankTransactions',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['bankTransactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
          >['bankTransactions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['bankTransactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['bankTransactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bankAccounts(toValue(params3))
        .bankTransactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['bankTransactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['bankAccounts']
                >['bankTransactions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']
              >['bankTransactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']
              >['bankTransactions']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bankAccounts/{bankAccountId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bankAccounts(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['bankAccounts']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/billCreditNotes',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billCreditNotes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['billCreditNotes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billCreditNotes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billCreditNotes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.billCreditNotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billCreditNotes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['billCreditNotes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['billCreditNotes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['billCreditNotes']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/billCreditNotes/{billCreditNoteId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['push']['billCreditNotes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.billCreditNotes(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['billCreditNotes']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['billCreditNotes']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['billCreditNotes']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/billPayments',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billPayments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['billPayments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billPayments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billPayments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.billPayments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBillPayments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['billPayments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['billPayments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['billPayments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['billPayments']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsMutationOptions<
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

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/billPayments/{billPaymentId}',
    'DELETE',
  ] as const
}

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.billPayments(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['billPayments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['billPayments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['billPayments']
              >['delete']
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
    getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bills',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBills<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bills']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['bills']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['bills']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bills/{billId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bills(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationOptions<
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

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bills/{billId}',
    'DELETE',
  ] as const
}

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bills(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
              >['delete']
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
    getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachmentsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bills/{billId}/attachments',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
          >['attachments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['attachments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['attachments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.bills(toValue(params3))
        .attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
                >['attachments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
              >['attachments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachmentsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/creditNotes',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['creditNotes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['creditNotes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['creditNotes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['creditNotes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.creditNotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['creditNotes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['creditNotes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['creditNotes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['creditNotes']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/creditNotes/{creditNoteId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.creditNotes(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['creditNotes']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['creditNotes']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['creditNotes']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushCustomersMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/customers',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushCustomersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['customers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushCustomers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['customers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['customers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['customers']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushCustomersMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/customers/{customerId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.customers(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['customers']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/directCosts',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directCosts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['directCosts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directCosts']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directCosts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.directCosts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushDirectCosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directCosts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['directCosts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['directCosts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['directCosts']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachmentMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/directCosts/{directCostId}/attachment',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
          >['attachment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
        >['attachment']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
        >['attachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.directCosts(toValue(params3))
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['directCosts']
                >['attachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['directCosts']
              >['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['directCosts']
              >['attachment']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachmentMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/directIncomes',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directIncomes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['directIncomes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directIncomes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directIncomes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.directIncomes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['directIncomes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['directIncomes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['directIncomes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['directIncomes']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachmentMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/directIncomes/{directIncomeId}/attachment',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
          >['attachment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
        >['attachment']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
        >['attachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.directIncomes(toValue(params3))
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['directIncomes']
                >['attachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['directIncomes']
              >['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['directIncomes']
              >['attachment']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachmentMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/invoices',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['invoices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['invoices']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['invoices']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.invoices(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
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
                  ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationOptions<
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

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}',
    'DELETE',
  ] as const
}

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.invoices(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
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
                  ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
              >['delete']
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
    getDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachmentMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}/attachment',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
          >['attachment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['attachment']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['attachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.invoices(toValue(params3))
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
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
                  ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
                >['attachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
              >['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
              >['attachment']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachmentMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushItemsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/items',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['items']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['items']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['items']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['items']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdConnectionsConnectionIdPushItemsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/journalEntries',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['journalEntries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['journalEntries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['journalEntries']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['journalEntries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.journalEntries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['journalEntries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['journalEntries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['journalEntries']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['journalEntries']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesMutationOptions<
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

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/journalEntries/{journalEntryId}',
    'DELETE',
  ] as const
}

export function getDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.journalEntries(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['journalEntries']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['journalEntries']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['journalEntries']
              >['delete']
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
    getDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/journals',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journals']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journals']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journals']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journals']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.journals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushJournals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journals']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['journals']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['journals']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['journals']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushPaymentsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/payments',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['payments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['payments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['payments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['payments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushPayments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['payments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['payments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['payments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['payments']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushPaymentsMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/purchaseOrders',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['purchaseOrders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['purchaseOrders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['purchaseOrders']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['purchaseOrders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.purchaseOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['push']['purchaseOrders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['purchaseOrders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['purchaseOrders']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['purchaseOrders']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/purchaseOrders/{purchaseOrderId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.purchaseOrders(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['purchaseOrders']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['purchaseOrders']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['purchaseOrders']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushSuppliersMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/suppliers',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushSuppliersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['suppliers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushSuppliersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.suppliers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushSuppliers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['suppliers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['suppliers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['suppliers']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushSuppliersMutationOptions<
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

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/suppliers/{supplierId}',
    'PUT',
  ] as const
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.suppliers(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['push']['suppliers']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
              >['put']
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
    getPutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierIdMutationOptions<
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

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushTransfersMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/transfers',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushTransfersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['transfers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['push']['transfers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['transfers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['transfers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdConnectionsConnectionIdPushTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .push.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushTransfers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['push']['transfers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['transfers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['transfers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['push']['transfers']['post']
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
    getPostCompaniesCompanyIdConnectionsConnectionIdPushTransfersMutationOptions<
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

export function getCompaniesCompanyIdDataAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/accounts', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataAccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataAccountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.accounts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['accounts']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/accounts/{accountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['accounts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataAccountsAccountIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.accounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataAccountsAccountIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.accounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/bankAccounts/{accountId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.bankAccounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBankAccountsAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.bankAccounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/bankAccounts/{accountId}/transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.bankAccounts(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBankAccountsAccountIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['data']['bankAccounts']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['data']['bankAccounts']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['data']['bankAccounts']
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
                  ReturnType<typeof client.companies>['data']['bankAccounts']
                >['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.bankAccounts(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBillCreditNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/billCreditNotes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataBillCreditNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataBillCreditNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.billCreditNotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBillCreditNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBillCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataBillCreditNotesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.billCreditNotes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/billCreditNotes/{billCreditNoteId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.billCreditNotes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBillCreditNotesBillCreditNoteId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.billCreditNotes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBillPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['billPayments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/billPayments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataBillPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['billPayments']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataBillPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.billPayments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBillPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['billPayments']['get']>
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
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBillPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['billPayments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataBillPaymentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.billPayments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['billPayments']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/billPayments/{billPaymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['billPayments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.billPayments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBillPaymentsBillPaymentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['billPayments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.billPayments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBillsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['bills']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/bills', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataBillsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['bills']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataBillsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.bills.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBills<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBillsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['bills']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataBillsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.bills.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataBillsBillIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['bills']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/bills/{billId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataBillsBillIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['bills']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataBillsBillIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.bills(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataBillsBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['bills']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataBillsBillIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataBillsBillIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.bills(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataCreditNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/creditNotes', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataCreditNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataCreditNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.creditNotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataCreditNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataCreditNotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.creditNotes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['creditNotes']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/creditNotes/{creditNoteId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['creditNotes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.creditNotes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataCreditNotesCreditNoteId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['creditNotes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.creditNotes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/customers', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['customers']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataCustomersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.customers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['customers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataCustomersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.customers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataCustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['customers']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/customers/{customerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataCustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['customers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataCustomersCustomerIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.customers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataCustomersCustomerId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['customers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataCustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataCustomersCustomerIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.customers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/financials/balanceSheet',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataFinancialsBalanceSheetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.financials.balanceSheet.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataFinancialsBalanceSheet<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']>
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
                ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.financials.balanceSheet.get({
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

export function getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/financials/cashFlowStatement',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.financials.cashFlowStatement.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataFinancialsCashFlowStatement<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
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
                >['data']['financials']['cashFlowStatement']['get']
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
                >['data']['financials']['cashFlowStatement']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.financials.cashFlowStatement.get({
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

export function getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/financials/profitAndLoss',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataFinancialsProfitAndLossQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.financials.profitAndLoss.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataFinancialsProfitAndLoss<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']>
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
                ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.financials.profitAndLoss.get({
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

export function getCompaniesCompanyIdDataInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{companyId}/data/info', toValue(params)] as const
}

export function getCompaniesCompanyIdDataInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['data']['info']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['data']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdDataInfoMutationKey() {
  return ['companies', '/companies/{companyId}/data/info', 'POST'] as const
}

export function getPostCompaniesCompanyIdDataInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.companies>['data']['info']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['data']['info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdDataInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(toValue(params)).data.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdDataInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.companies>['data']['info']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['data']['info']['post']>[1]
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
  const mutationDefaults = getPostCompaniesCompanyIdDataInfoMutationOptions<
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

export function getCompaniesCompanyIdDataInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/invoices', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.invoices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataInvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.invoices.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/invoices/{invoiceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.invoices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.invoices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/invoices/{invoiceId}/pdf',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.invoices(toValue(params2))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataInvoicesInvoiceIdPdf<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.invoices(toValue(params2))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/items', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.items.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataItemsItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['items']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/items/{itemId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataItemsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataItemsItemIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataItemsItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataItemsItemIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataJournalEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/journalEntries',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataJournalEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataJournalEntriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.journalEntries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataJournalEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataJournalEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataJournalEntriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.journalEntries.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['journalEntries']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/journalEntries/{journalEntryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['journalEntries']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.journalEntries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataJournalEntriesJournalEntryId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['journalEntries']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.journalEntries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataJournalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['journals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/journals', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataJournalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['journals']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataJournalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.journals.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataJournals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataJournalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['journals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataJournalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.journals.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataJournalsJournalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['journals']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/journals/{journalId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataJournalsJournalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['journals']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataJournalsJournalIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.journals(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataJournalsJournalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['journals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataJournalsJournalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataJournalsJournalIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.journals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataPaymentMethodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/paymentMethods',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataPaymentMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataPaymentMethodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.paymentMethods.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataPaymentMethodsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.paymentMethods.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/paymentMethods/{paymentMethodId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.paymentMethods(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataPaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.paymentMethods(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/payments', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.payments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataPaymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.payments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['payments']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/payments/{paymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataPaymentsPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['payments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.payments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['payments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.payments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataPurchaseOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/purchaseOrders',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataPurchaseOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataPurchaseOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.purchaseOrders.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataPurchaseOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataPurchaseOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataPurchaseOrdersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.purchaseOrders.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/purchaseOrders/{purchaseOrderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.purchaseOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.purchaseOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataSalesOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/salesOrders', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataSalesOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataSalesOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.salesOrders.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataSalesOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataSalesOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataSalesOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.salesOrders.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['salesOrders']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/salesOrders/{salesOrderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['salesOrders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.salesOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataSalesOrdersSalesOrderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['salesOrders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.salesOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataSuppliersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['suppliers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/suppliers', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataSuppliersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['suppliers']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataSuppliersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.suppliers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataSuppliers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataSuppliersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['suppliers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataSuppliersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.suppliers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['suppliers']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/suppliers/{supplierId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataSuppliersSupplierIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['suppliers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.suppliers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataSuppliersSupplierId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['suppliers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.suppliers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataTaxRatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['taxRates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/taxRates', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdDataTaxRatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['taxRates']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataTaxRatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.taxRates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataTaxRates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataTaxRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['taxRates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataTaxRatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.taxRates.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['taxRates']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/data/taxRates/{taxRateId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['taxRates']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.taxRates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataTaxRatesTaxRateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['data']['taxRates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.taxRates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdDataTrackingCategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/trackingCategories',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataTrackingCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdDataTrackingCategoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.trackingCategories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataTrackingCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataTrackingCategoriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.trackingCategories.get({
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

export function getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']>[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/data/trackingCategories/{trackingCategoryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .data.trackingCategories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .data.trackingCategories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsAgedCreditorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/agedCreditor',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdReportsAgedCreditorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdReportsAgedCreditorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.agedCreditor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdReportsAgedCreditor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdReportsAgedCreditorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdReportsAgedCreditorQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.agedCreditor.get({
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

export function getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/reports/agedCreditor/available',
    toValue(params),
  ] as const
}

export function getCompaniesCompanyIdReportsAgedCreditorAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<
    ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.agedCreditor.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdReportsAgedCreditorAvailable<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']>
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
                ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.agedCreditor.available.get({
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

export function getCompaniesCompanyIdReportsAgedDebtorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/reports/agedDebtor',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdReportsAgedDebtorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdReportsAgedDebtorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.agedDebtor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdReportsAgedDebtor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>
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
              ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdReportsAgedDebtorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdReportsAgedDebtorQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.agedDebtor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/reports/agedDebtor/available',
    toValue(params),
  ] as const
}

export function getCompaniesCompanyIdReportsAgedDebtorAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<
    ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .reports.agedDebtor.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdReportsAgedDebtorAvailable<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']>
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
                ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .reports.agedDebtor.available.get({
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
