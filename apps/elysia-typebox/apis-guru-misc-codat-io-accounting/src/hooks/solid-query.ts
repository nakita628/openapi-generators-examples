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

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['accountTransactions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.accountTransactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['accountTransactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/accountTransactions/{accountTransactionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.accountTransactions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['accountTransactions']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['accountTransactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataAccountTransactionsAccountTransactionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bankAccounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.bankAccounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataBankAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bankAccounts/{accountId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.bankAccounts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['bankAccounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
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
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >['bankTransactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
          >['bankTransactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.bankAccounts(params3)
        .bankTransactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.bills(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments/{attachmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.bills(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']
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
                    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments/{attachmentId}/download',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.bills(params3)
        .attachments(params4)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownload<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
    >['attachments']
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
                    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bills']
                  >['attachments']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataBillsBillIdAttachmentsAttachmentIdDownloadQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/customers/{customerId}/attachments',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
          >['attachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.customers(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['customers']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/customers/{customerId}/attachments/{attachmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.customers(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/customers/{customerId}/attachments/{attachmentId}/download',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.customers(params3)
        .attachments(params4)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownload<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['customers']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCustomersCustomerIdAttachmentsAttachmentIdDownloadQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directCosts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectCosts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directCosts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directCosts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
          >['attachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directCosts(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directCosts']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments/{attachmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directCosts(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments/{attachmentId}/download',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directCosts(params3)
        .attachments(params4)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownload<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directCosts']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectCostsDirectCostIdAttachmentsAttachmentIdDownloadQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directIncomes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directIncomes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directIncomes']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}/attachments',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
          >['attachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directIncomes(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['directIncomes']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']
  >[0],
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
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directIncomes(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/directIncomes/{directIncomeId}/attachments/{attachmentId}/download',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.directIncomes(params3)
        .attachments(params4)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownload<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['directIncomes']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataDirectIncomesDirectIncomeIdAttachmentsAttachmentIdDownloadQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.invoices(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments/{attachmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.invoices(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments/{attachmentId}/download',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.invoices(params3)
        .attachments(params4)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownload<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['invoices']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataInvoicesInvoiceIdAttachmentsAttachmentIdDownloadQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/suppliers/{supplierId}/attachments',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
          >['attachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.suppliers(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['suppliers']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/suppliers/{supplierId}/attachments/{attachmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.suppliers(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/suppliers/{supplierId}/attachments/{attachmentId}/download',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
      >['attachments']
    >['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.suppliers(params3)
        .attachments(params4)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownload<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['suppliers']
    >['attachments']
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryKey
          >
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataSuppliersSupplierIdAttachmentsAttachmentIdDownloadQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/transfers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.transfers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataTransfers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataTransfersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/transfers/{transferId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data.transfers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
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
                    ReturnType<typeof client.companies>['connections']
                  >['data']['transfers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['transfers']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataTransfersTransferIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bankAccounts',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.bankAccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['bankAccounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bankAccounts/{accountId}/bankTransactions',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
    >['bankTransactions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey
    >
  >({
    queryKey:
      getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.bankAccounts(params3)
        .bankTransactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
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
                    ReturnType<typeof client.companies>['connections']
                  >['options']['bankAccounts']
                >['bankTransactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/billCreditNotes',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['billCreditNotes']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.billCreditNotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['billCreditNotes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsBillCreditNotesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/billPayments',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['billPayments']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.billPayments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsBillPayments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['billPayments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsBillPaymentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bills',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.bills.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsBills<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bills']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsBillsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/chartOfAccounts',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['chartOfAccounts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.chartOfAccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['chartOfAccounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsChartOfAccountsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/creditNotes',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['creditNotes']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.creditNotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['creditNotes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsCreditNotesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/customers',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['customers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsCustomers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['customers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsCustomersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/directCosts',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['directCosts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.directCosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCosts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['directCosts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectCostsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/directIncomes',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['directIncomes']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.directIncomes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['directIncomes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsDirectIncomesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/invoices',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['invoices']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsInvoices<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['invoices']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsInvoicesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/items',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsItems<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['items']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsItemsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/journalEntries',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['journalEntries']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.journalEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntries<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['journalEntries']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalEntriesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/journals',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['journals']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.journals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsJournals<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['journals']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsJournalsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/payments',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['payments']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsPayments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['payments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsPaymentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/purchaseOrders',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['options']['purchaseOrders']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.purchaseOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrders<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['options']['purchaseOrders']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsPurchaseOrdersQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/suppliers',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['suppliers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.suppliers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['suppliers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsSuppliersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/transfers',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['transfers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .options.transfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdOptionsTransfers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['options']['transfers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdOptionsTransfersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushAccountsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.bankAccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccounts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.bankAccounts(params3)
        .bankTransactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.bankAccounts(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsBankAccountIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.billCreditNotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.billCreditNotes(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billCreditNotes']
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushBillCreditNotesBillCreditNoteIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.billPayments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushBillPayments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.billPayments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['billPayments']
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
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillPaymentsBillPaymentIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.bills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushBills<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.bills(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.bills(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.bills(params3)
        .attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bills']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushBillsBillIdAttachmentsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.creditNotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.creditNotes(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['creditNotes']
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushCreditNotesCreditNoteIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushCustomers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushCustomersMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.customers(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['customers']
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushCustomersCustomerIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.directCosts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCosts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.directCosts(params3)
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachment<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directCosts']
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectCostsDirectCostIdAttachmentMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.directIncomes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.directIncomes(params3)
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachment<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['directIncomes']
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushDirectIncomesDirectIncomeIdAttachmentMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushInvoices<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.invoices(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.invoices(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.invoices(params3)
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachment<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['invoices']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushInvoicesInvoiceIdAttachmentMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushItems<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushItemsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.journalEntries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntries<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.journalEntries(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['journalEntries']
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
      getDeleteCompaniesCompanyIdConnectionsConnectionIdPushJournalEntriesJournalEntryIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.journals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushJournals<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushJournalsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushPayments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushPaymentsMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.purchaseOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrders<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.purchaseOrders(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['purchaseOrders']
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushPurchaseOrdersPurchaseOrderIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.suppliers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushSuppliers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushSuppliersMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
  >[0],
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
        .companies(params)
        .connections(params2)
        .push.suppliers(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['suppliers']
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
      getPutCompaniesCompanyIdConnectionsConnectionIdPushSuppliersSupplierIdMutationOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
        .companies(params)
        .connections(params2)
        .push.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdConnectionsConnectionIdPushTransfers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostCompaniesCompanyIdConnectionsConnectionIdPushTransfersMutationOptions<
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

export function getCompaniesCompanyIdDataAccountsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/accounts', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataAccountsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataAccountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataAccountsAccountIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['accounts']>[0],
) {
  return ['companies', '/companies/{companyId}/data/accounts/{accountId}', params, params2] as const
}

export function getCompaniesCompanyIdDataAccountsAccountIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataAccountsAccountIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataAccountsAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.accounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataAccountsAccountId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataAccountsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['accounts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataAccountsAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/bankAccounts/{accountId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.bankAccounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBankAccountsAccountId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataBankAccountsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataBankAccountsAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/bankAccounts/{accountId}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['transactions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.bankAccounts(params2)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBankAccountsAccountIdTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['bankAccounts']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['bankAccounts']>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataBankAccountsAccountIdTransactionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBillCreditNotesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/billCreditNotes', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataBillCreditNotesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataBillCreditNotesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBillCreditNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.billCreditNotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBillCreditNotes<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataBillCreditNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataBillCreditNotesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/billCreditNotes/{billCreditNoteId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.billCreditNotes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBillCreditNotesBillCreditNoteId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['billCreditNotes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['billCreditNotes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataBillCreditNotesBillCreditNoteIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBillPaymentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['billPayments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/billPayments', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataBillPaymentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['billPayments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataBillPaymentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBillPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.billPayments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBillPayments<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataBillPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['billPayments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataBillPaymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['billPayments']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/billPayments/{billPaymentId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['billPayments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.billPayments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBillPaymentsBillPaymentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['billPayments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['billPayments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataBillPaymentsBillPaymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBillsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['bills']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/bills', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataBillsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['bills']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataBillsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBillsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.bills.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBills<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['bills']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataBillsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['bills']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataBillsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataBillsBillIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['bills']>[0],
) {
  return ['companies', '/companies/{companyId}/data/bills/{billId}', params, params2] as const
}

export function getCompaniesCompanyIdDataBillsBillIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['bills']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataBillsBillIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataBillsBillIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.bills(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataBillsBillId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['bills']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataBillsBillIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['bills']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataBillsBillIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataCreditNotesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/creditNotes', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataCreditNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataCreditNotesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataCreditNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.creditNotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataCreditNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataCreditNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataCreditNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/creditNotes/{creditNoteId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['creditNotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.creditNotes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataCreditNotesCreditNoteId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['creditNotes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['creditNotes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataCreditNotesCreditNoteIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataCustomersQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/customers', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['customers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataCustomersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataCustomersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.customers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['customers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataCustomersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataCustomersCustomerIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['customers']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/customers/{customerId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataCustomersCustomerIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['customers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataCustomersCustomerIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataCustomersCustomerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.customers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataCustomersCustomerId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['customers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataCustomersCustomerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['customers']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataCustomersCustomerIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/financials/balanceSheet',
    params,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataFinancialsBalanceSheetQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.financials.balanceSheet.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataFinancialsBalanceSheet<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataFinancialsBalanceSheetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['data']['financials']['balanceSheet']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataFinancialsBalanceSheetQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/financials/cashFlowStatement',
    params,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.financials.cashFlowStatement.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataFinancialsCashFlowStatement<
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
                >['data']['financials']['cashFlowStatement']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['data']['financials']['cashFlowStatement']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataFinancialsCashFlowStatementQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/data/financials/profitAndLoss',
    params,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdDataFinancialsProfitAndLossQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<
    ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.financials.profitAndLoss.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataFinancialsProfitAndLoss<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataFinancialsProfitAndLossQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.companies>['data']['financials']['profitAndLoss']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataFinancialsProfitAndLossQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataInfoQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/data/info', params] as const
}

export function getCompaniesCompanyIdDataInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['data']['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataInfoQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['data']['info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.companies>[0]) {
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
      const { data, error } = await client.companies(params).data.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompaniesCompanyIdDataInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompaniesCompanyIdDataInfoMutationOptions<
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

export function getCompaniesCompanyIdDataInvoicesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/invoices', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataInvoicesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.invoices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['invoices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataInvoicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0],
) {
  return ['companies', '/companies/{companyId}/data/invoices/{invoiceId}', params, params2] as const
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.invoices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataInvoicesInvoiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataInvoicesInvoiceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/invoices/{invoiceId}/pdf',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.invoices(params2)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataInvoicesInvoiceIdPdf<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['invoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['invoices']>['pdf']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataInvoicesInvoiceIdPdfQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataItemsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/items', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataItemsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataItemsItemIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['items']>[0],
) {
  return ['companies', '/companies/{companyId}/data/items/{itemId}', params, params2] as const
}

export function getCompaniesCompanyIdDataItemsItemIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataItemsItemIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataItemsItemIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataItemsItemId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataItemsItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['data']['items']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataItemsItemIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataJournalEntriesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/journalEntries', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataJournalEntriesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataJournalEntriesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataJournalEntriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.journalEntries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataJournalEntries<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataJournalEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataJournalEntriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/journalEntries/{journalEntryId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['journalEntries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.journalEntries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataJournalEntriesJournalEntryId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['journalEntries']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['journalEntries']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataJournalEntriesJournalEntryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataJournalsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['journals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/journals', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataJournalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['journals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataJournalsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataJournalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.journals.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataJournals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['journals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataJournalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['journals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataJournalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataJournalsJournalIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['journals']>[0],
) {
  return ['companies', '/companies/{companyId}/data/journals/{journalId}', params, params2] as const
}

export function getCompaniesCompanyIdDataJournalsJournalIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['journals']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataJournalsJournalIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataJournalsJournalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.journals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataJournalsJournalId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['journals']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataJournalsJournalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['journals']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataJournalsJournalIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataPaymentMethodsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/paymentMethods', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataPaymentMethodsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataPaymentMethodsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataPaymentMethodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.paymentMethods.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataPaymentMethods<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataPaymentMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataPaymentMethodsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/paymentMethods/{paymentMethodId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.paymentMethods(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataPaymentMethodsPaymentMethodId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['paymentMethods']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['paymentMethods']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataPaymentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/payments', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataPaymentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.payments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['payments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataPaymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['payments']>[0],
) {
  return ['companies', '/companies/{companyId}/data/payments/{paymentId}', params, params2] as const
}

export function getCompaniesCompanyIdDataPaymentsPaymentIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['payments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.payments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataPaymentsPaymentId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['payments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataPaymentsPaymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['payments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataPaymentsPaymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataPurchaseOrdersQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/purchaseOrders', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataPurchaseOrdersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataPurchaseOrdersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataPurchaseOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.purchaseOrders.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataPurchaseOrders<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataPurchaseOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataPurchaseOrdersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/purchaseOrders/{purchaseOrderId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.purchaseOrders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['purchaseOrders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['purchaseOrders']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataPurchaseOrdersPurchaseOrderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataSalesOrdersQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/salesOrders', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataSalesOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataSalesOrdersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataSalesOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.salesOrders.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataSalesOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataSalesOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataSalesOrdersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/salesOrders/{salesOrderId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['salesOrders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.salesOrders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataSalesOrdersSalesOrderId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['salesOrders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['salesOrders']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataSalesOrdersSalesOrderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataSuppliersQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['suppliers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/suppliers', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataSuppliersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['suppliers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataSuppliersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataSuppliersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.suppliers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataSuppliers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataSuppliersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['suppliers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataSuppliersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['suppliers']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/suppliers/{supplierId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataSuppliersSupplierIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['suppliers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.suppliers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataSuppliersSupplierId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['suppliers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataSuppliersSupplierIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['suppliers']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataSuppliersSupplierIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataTaxRatesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['taxRates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/taxRates', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataTaxRatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['taxRates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataTaxRatesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataTaxRatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.taxRates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataTaxRates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataTaxRatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['taxRates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataTaxRatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['taxRates']>[0],
) {
  return ['companies', '/companies/{companyId}/data/taxRates/{taxRateId}', params, params2] as const
}

export function getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['taxRates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.taxRates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataTaxRatesTaxRateId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['taxRates']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['taxRates']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataTaxRatesTaxRateIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataTrackingCategoriesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/data/trackingCategories', params, keyArgs] as const
}

export function getCompaniesCompanyIdDataTrackingCategoriesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdDataTrackingCategoriesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataTrackingCategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.trackingCategories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataTrackingCategories<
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
  params: () => Parameters<typeof client.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdDataTrackingCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdDataTrackingCategoriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/data/trackingCategories/{trackingCategoryId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .data.trackingCategories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryId<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['data']['trackingCategories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['data']['trackingCategories']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdDataTrackingCategoriesTrackingCategoryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdReportsAgedCreditorQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/reports/agedCreditor', params, keyArgs] as const
}

export function getCompaniesCompanyIdReportsAgedCreditorQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsAgedCreditorQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsAgedCreditorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.agedCreditor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdReportsAgedCreditor<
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
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdReportsAgedCreditorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['reports']['agedCreditor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdReportsAgedCreditorQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/reports/agedCreditor/available', params] as const
}

export function getCompaniesCompanyIdReportsAgedCreditorAvailableQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<
    ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.agedCreditor.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdReportsAgedCreditorAvailable<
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
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdReportsAgedCreditorAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['reports']['agedCreditor']['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdReportsAgedCreditorAvailableQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdReportsAgedDebtorQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/reports/agedDebtor', params, keyArgs] as const
}

export function getCompaniesCompanyIdReportsAgedDebtorQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsAgedDebtorQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsAgedDebtorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.agedDebtor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdReportsAgedDebtor<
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
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdReportsAgedDebtorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['reports']['agedDebtor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdReportsAgedDebtorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/reports/agedDebtor/available', params] as const
}

export function getCompaniesCompanyIdReportsAgedDebtorAvailableQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<
    ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey>
  >({
    queryKey: getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .reports.agedDebtor.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdReportsAgedDebtorAvailable<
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
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdReportsAgedDebtorAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.companies>['reports']['agedDebtor']['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdReportsAgedDebtorAvailableQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
