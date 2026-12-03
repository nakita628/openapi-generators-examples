import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAccountsKey() {
  return ['Accounts'] as const
}

export function getBankTransactionsKey() {
  return ['BankTransactions'] as const
}

export function getBankTransfersKey() {
  return ['BankTransfers'] as const
}

export function getBatchPaymentsKey() {
  return ['BatchPayments'] as const
}

export function getBrandingThemesKey() {
  return ['BrandingThemes'] as const
}

export function getBudgetsKey() {
  return ['Budgets'] as const
}

export function getContactGroupsKey() {
  return ['ContactGroups'] as const
}

export function getContactsKey() {
  return ['Contacts'] as const
}

export function getCreditNotesKey() {
  return ['CreditNotes'] as const
}

export function getCurrenciesKey() {
  return ['Currencies'] as const
}

export function getExpenseClaimsKey() {
  return ['ExpenseClaims'] as const
}

export function getInvoiceRemindersKey() {
  return ['InvoiceReminders'] as const
}

export function getInvoicesKey() {
  return ['Invoices'] as const
}

export function getItemsKey() {
  return ['Items'] as const
}

export function getJournalsKey() {
  return ['Journals'] as const
}

export function getLinkedTransactionsKey() {
  return ['LinkedTransactions'] as const
}

export function getManualJournalsKey() {
  return ['ManualJournals'] as const
}

export function getOrganisationKey() {
  return ['Organisation'] as const
}

export function getOverpaymentsKey() {
  return ['Overpayments'] as const
}

export function getPaymentServicesKey() {
  return ['PaymentServices'] as const
}

export function getPaymentsKey() {
  return ['Payments'] as const
}

export function getPrepaymentsKey() {
  return ['Prepayments'] as const
}

export function getPurchaseOrdersKey() {
  return ['PurchaseOrders'] as const
}

export function getQuotesKey() {
  return ['Quotes'] as const
}

export function getReceiptsKey() {
  return ['Receipts'] as const
}

export function getRepeatingInvoicesKey() {
  return ['RepeatingInvoices'] as const
}

export function getReportsKey() {
  return ['Reports'] as const
}

export function getSetupKey() {
  return ['Setup'] as const
}

export function getTaxRatesKey() {
  return ['TaxRates'] as const
}

export function getTrackingCategoriesKey() {
  return ['TrackingCategories'] as const
}

export function getUsersKey() {
  return ['Users'] as const
}

export function getAccountsQueryKey(options?: Parameters<typeof client.Accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Accounts', '/Accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.Accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Accounts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutAccountsMutationKey() {
  return ['Accounts', '/Accounts', 'PUT'] as const
}

export function getPutAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Accounts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Accounts.put>[0]
      options?: Parameters<typeof client.Accounts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Accounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Accounts.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Accounts.put>[0]
          options?: Parameters<typeof client.Accounts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountsAccountIDQueryKey(params: Parameters<typeof client.Accounts>[0]) {
  return ['Accounts', '/Accounts/{AccountID}', params] as const
}

export function getAccountsAccountIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: Parameters<ReturnType<typeof client.Accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIDQueryKey>
  >({
    queryKey: getAccountsAccountIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsAccountIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAccountsAccountIDMutationKey() {
  return ['Accounts', '/Accounts/{AccountID}', 'POST'] as const
}

export function getPostAccountsAccountIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Accounts>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Accounts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Accounts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Accounts>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Accounts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAccountsAccountIDMutationKey() {
  return ['Accounts', '/Accounts/{AccountID}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountsAccountIDAttachmentsQueryKey(
  params: Parameters<typeof client.Accounts>[0],
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments', params] as const
}

export function getAccountsAccountIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: Parameters<ReturnType<typeof client.Accounts>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIDAttachmentsQueryKey>
  >({
    queryKey: getAccountsAccountIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Accounts(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Accounts>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIDAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAccountsAccountIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{AttachmentID}', params, params2] as const
}

export function getAccountsAccountIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getAccountsAccountIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Accounts(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountsAccountIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAccountsAccountIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{FileName}', params, params2] as const
}

export function getAccountsAccountIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getAccountsAccountIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Accounts(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountsAccountIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutAccountsAccountIDAttachmentsFileNameMutationKey() {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutAccountsAccountIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Accounts(params).Attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountsAccountIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAccountsAccountIDAttachmentsFileNameMutationKey() {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{FileName}', 'POST'] as const
}

export function getPostAccountsAccountIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Accounts(params).Attachments(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBatchPaymentsQueryKey(options?: Parameters<typeof client.BatchPayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BatchPayments', '/BatchPayments', keyArgs] as const
}

export function getBatchPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(options?: Parameters<typeof client.BatchPayments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchPaymentsQueryKey>
  >({
    queryKey: getBatchPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BatchPayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBatchPayments<
  TData = Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BatchPayments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBatchPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutBatchPaymentsMutationKey() {
  return ['BatchPayments', '/BatchPayments', 'PUT'] as const
}

export function getPutBatchPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchPayments.put>[0]
      options?: Parameters<typeof client.BatchPayments.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBatchPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchPayments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.BatchPayments.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.BatchPayments.put>[0]
          options?: Parameters<typeof client.BatchPayments.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBatchPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBatchPaymentsMutationKey() {
  return ['BatchPayments', '/BatchPayments', 'POST'] as const
}

export function getPostBatchPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchPayments.post>[0]
      options?: Parameters<typeof client.BatchPayments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchPayments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.BatchPayments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.BatchPayments.post>[0]
          options?: Parameters<typeof client.BatchPayments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBatchPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBatchPaymentsBatchPaymentIDQueryKey(
  params: Parameters<typeof client.BatchPayments>[0],
) {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}', params] as const
}

export function getBatchPaymentsBatchPaymentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: Parameters<ReturnType<typeof client.BatchPayments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBatchPaymentsBatchPaymentIDQueryKey>
  >({
    queryKey: getBatchPaymentsBatchPaymentIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BatchPayments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBatchPaymentsBatchPaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BatchPayments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBatchPaymentsBatchPaymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BatchPayments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBatchPaymentsBatchPaymentIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostBatchPaymentsBatchPaymentIDMutationKey() {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}', 'POST'] as const
}

export function getPostBatchPaymentsBatchPaymentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BatchPayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BatchPayments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.BatchPayments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchPaymentsBatchPaymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchPayments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBatchPaymentsBatchPaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BatchPayments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BatchPayments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.BatchPayments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBatchPaymentsBatchPaymentIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBatchPaymentsBatchPaymentIDHistoryQueryKey(
  params: Parameters<typeof client.BatchPayments>[0],
) {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}/History', params] as const
}

export function getBatchPaymentsBatchPaymentIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBatchPaymentsBatchPaymentIDHistoryQueryKey>
  >({
    queryKey: getBatchPaymentsBatchPaymentIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BatchPayments(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBatchPaymentsBatchPaymentIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BatchPayments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBatchPaymentsBatchPaymentIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBatchPaymentsBatchPaymentIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutBatchPaymentsBatchPaymentIDHistoryMutationKey() {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}/History', 'PUT'] as const
}

export function getPutBatchPaymentsBatchPaymentIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BatchPayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBatchPaymentsBatchPaymentIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchPayments(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBatchPaymentsBatchPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BatchPayments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBatchPaymentsBatchPaymentIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransactionsQueryKey(
  options?: Parameters<typeof client.BankTransactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankTransactions', '/BankTransactions', keyArgs] as const
}

export function getBankTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(options?: Parameters<typeof client.BankTransactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransactionsQueryKey>
  >({
    queryKey: getBankTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BankTransactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransactions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBankTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutBankTransactionsMutationKey() {
  return ['BankTransactions', '/BankTransactions', 'PUT'] as const
}

export function getPutBankTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BankTransactions.put>[0]
      options?: Parameters<typeof client.BankTransactions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransactions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransactions.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.BankTransactions.put>[0]
          options?: Parameters<typeof client.BankTransactions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBankTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBankTransactionsMutationKey() {
  return ['BankTransactions', '/BankTransactions', 'POST'] as const
}

export function getPostBankTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BankTransactions.post>[0]
      options?: Parameters<typeof client.BankTransactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransactions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.BankTransactions.post>[0]
          options?: Parameters<typeof client.BankTransactions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransactionsBankTransactionIDQueryKey(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}', params, keyArgs] as const
}

export function getBankTransactionsBankTransactionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransactionsBankTransactionIDQueryKey>
  >({
    queryKey: getBankTransactionsBankTransactionIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransactionsBankTransactionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsBankTransactionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankTransactionsBankTransactionIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostBankTransactionsBankTransactionIDMutationKey() {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}', 'POST'] as const
}

export function getPostBankTransactionsBankTransactionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BankTransactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BankTransactions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.BankTransactions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransactionsBankTransactionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransactions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBankTransactionsBankTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BankTransactions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.BankTransactions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankTransactionsBankTransactionIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransactionsBankTransactionIDAttachmentsQueryKey(
  params: Parameters<typeof client.BankTransactions>[0],
) {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}/Attachments', params] as const
}

export function getBankTransactionsBankTransactionIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsQueryKey>
  >({
    queryKey: getBankTransactionsBankTransactionIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransactionsBankTransactionIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankTransactionsBankTransactionIDAttachmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
) {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{AttachmentID}',
    params,
    params2,
  ] as const
}

export function getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransactionsBankTransactionIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
) {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    params,
    params2,
  ] as const
}

export function getBankTransactionsBankTransactionIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransactionsBankTransactionIDAttachmentsFileName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBankTransactionsBankTransactionIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutBankTransactionsBankTransactionIDAttachmentsFileNameMutationKey() {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function getPutBankTransactionsBankTransactionIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankTransactionsBankTransactionIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .Attachments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBankTransactionsBankTransactionIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutBankTransactionsBankTransactionIDAttachmentsFileNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBankTransactionsBankTransactionIDAttachmentsFileNameMutationKey() {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function getPostBankTransactionsBankTransactionIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransactionsBankTransactionIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .Attachments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBankTransactionsBankTransactionIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostBankTransactionsBankTransactionIDAttachmentsFileNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransactionsBankTransactionIDHistoryQueryKey(
  params: Parameters<typeof client.BankTransactions>[0],
) {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}/History', params] as const
}

export function getBankTransactionsBankTransactionIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransactionsBankTransactionIDHistoryQueryKey>
  >({
    queryKey: getBankTransactionsBankTransactionIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransactions(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransactionsBankTransactionIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsBankTransactionIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankTransactionsBankTransactionIDHistoryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutBankTransactionsBankTransactionIDHistoryMutationKey() {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}/History', 'PUT'] as const
}

export function getPutBankTransactionsBankTransactionIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BankTransactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankTransactionsBankTransactionIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransactions(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBankTransactionsBankTransactionIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransactions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBankTransactionsBankTransactionIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransfersQueryKey(options?: Parameters<typeof client.BankTransfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankTransfers', '/BankTransfers', keyArgs] as const
}

export function getBankTransfersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(options?: Parameters<typeof client.BankTransfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransfersQueryKey>
  >({
    queryKey: getBankTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BankTransfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransfers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBankTransfersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutBankTransfersMutationKey() {
  return ['BankTransfers', '/BankTransfers', 'PUT'] as const
}

export function getPutBankTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BankTransfers.put>[0]
      options?: Parameters<typeof client.BankTransfers.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransfers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransfers.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.BankTransfers.put>[0]
          options?: Parameters<typeof client.BankTransfers.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBankTransfersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBankTransfersMutationKey() {
  return ['BankTransfers', '/BankTransfers', 'POST'] as const
}

export function getPostBankTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BankTransfers.post>[0]
      options?: Parameters<typeof client.BankTransfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.BankTransfers.post>[0]
          options?: Parameters<typeof client.BankTransfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankTransfersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransfersBankTransferIDQueryKey(
  params: Parameters<typeof client.BankTransfers>[0],
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}', params] as const
}

export function getBankTransfersBankTransferIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: Parameters<ReturnType<typeof client.BankTransfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransfersBankTransferIDQueryKey>
  >({
    queryKey: getBankTransfersBankTransferIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransfersBankTransferID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersBankTransferIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BankTransfers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankTransfersBankTransferIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostBankTransfersBankTransferIDMutationKey() {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}', 'POST'] as const
}

export function getPostBankTransfersBankTransferIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BankTransfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BankTransfers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.BankTransfers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransfersBankTransferIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransfers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBankTransfersBankTransferID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BankTransfers>['post']>[0]
          options?: Parameters<ReturnType<typeof client.BankTransfers>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankTransfersBankTransferIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransfersBankTransferIDAttachmentsQueryKey(
  params: Parameters<typeof client.BankTransfers>[0],
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/Attachments', params] as const
}

export function getBankTransfersBankTransferIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransfersBankTransferIDAttachmentsQueryKey>
  >({
    queryKey: getBankTransfersBankTransferIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransfersBankTransferIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersBankTransferIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankTransfersBankTransferIDAttachmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
) {
  return [
    'BankTransfers',
    '/BankTransfers/{BankTransferID}/Attachments/{AttachmentID}',
    params,
    params2,
  ] as const
}

export function getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransfersBankTransferIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getBankTransfersBankTransferIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
) {
  return [
    'BankTransfers',
    '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    params,
    params2,
  ] as const
}

export function getBankTransfersBankTransferIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransfersBankTransferIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getBankTransfersBankTransferIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransfersBankTransferIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersBankTransferIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBankTransfersBankTransferIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutBankTransfersBankTransferIDAttachmentsFileNameMutationKey() {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutBankTransfersBankTransferIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankTransfersBankTransferIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .Attachments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBankTransfersBankTransferIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBankTransfersBankTransferIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBankTransfersBankTransferIDAttachmentsFileNameMutationKey() {
  return [
    'BankTransfers',
    '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function getPostBankTransfersBankTransferIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankTransfersBankTransferIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .Attachments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBankTransfersBankTransferIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  params2: () => Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankTransfersBankTransferIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBankTransfersBankTransferIDHistoryQueryKey(
  params: Parameters<typeof client.BankTransfers>[0],
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/History', params] as const
}

export function getBankTransfersBankTransferIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankTransfersBankTransferIDHistoryQueryKey>
  >({
    queryKey: getBankTransfersBankTransferIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BankTransfers(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBankTransfersBankTransferIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersBankTransferIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankTransfersBankTransferIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutBankTransfersBankTransferIDHistoryMutationKey() {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/History', 'PUT'] as const
}

export function getPutBankTransfersBankTransferIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BankTransfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankTransfersBankTransferIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BankTransfers(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBankTransfersBankTransferIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BankTransfers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBankTransfersBankTransferIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBrandingThemesQueryKey() {
  return ['BrandingThemes', '/BrandingThemes'] as const
}

export function getBrandingThemesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(options?: Parameters<typeof client.BrandingThemes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingThemesQueryKey>
  >({
    queryKey: getBrandingThemesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BrandingThemes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBrandingThemes<
  TData = Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BrandingThemes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandingThemesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBrandingThemesBrandingThemeIDQueryKey(
  params: Parameters<typeof client.BrandingThemes>[0],
) {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}', params] as const
}

export function getBrandingThemesBrandingThemeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: Parameters<ReturnType<typeof client.BrandingThemes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingThemesBrandingThemeIDQueryKey>
  >({
    queryKey: getBrandingThemesBrandingThemeIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BrandingThemes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBrandingThemesBrandingThemeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BrandingThemes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingThemesBrandingThemeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BrandingThemes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBrandingThemesBrandingThemeIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBrandingThemesBrandingThemeIDPaymentServicesQueryKey(
  params: Parameters<typeof client.BrandingThemes>[0],
) {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}/PaymentServices', params] as const
}

export function getBrandingThemesBrandingThemeIDPaymentServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingThemesBrandingThemeIDPaymentServicesQueryKey>
  >({
    queryKey: getBrandingThemesBrandingThemeIDPaymentServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BrandingThemes(params)
        .PaymentServices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBrandingThemesBrandingThemeIDPaymentServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.BrandingThemes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingThemesBrandingThemeIDPaymentServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBrandingThemesBrandingThemeIDPaymentServicesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostBrandingThemesBrandingThemeIDPaymentServicesMutationKey() {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}/PaymentServices', 'POST'] as const
}

export function getPostBrandingThemesBrandingThemeIDPaymentServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.BrandingThemes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrandingThemesBrandingThemeIDPaymentServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .BrandingThemes(params)
        .PaymentServices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBrandingThemesBrandingThemeIDPaymentServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.BrandingThemes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBrandingThemesBrandingThemeIDPaymentServicesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBudgetsQueryKey(options?: Parameters<typeof client.Budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Budgets', '/Budgets', keyArgs] as const
}

export function getBudgetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(options?: Parameters<typeof client.Budgets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsQueryKey>
  >({
    queryKey: getBudgetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Budgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Budgets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBudgetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBudgetsBudgetIDQueryKey(
  params: Parameters<typeof client.Budgets>[0],
  options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Budgets', '/Budgets/{BudgetID}', params, keyArgs] as const
}

export function getBudgetsBudgetIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Budgets>[0],
  options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIDQueryKey>
  >({
    queryKey: getBudgetsBudgetIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Budgets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBudgetsBudgetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Budgets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsBudgetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBudgetsBudgetIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getContactsQueryKey(options?: Parameters<typeof client.Contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Contacts', '/Contacts', keyArgs] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.Contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectContacts<
  TData = Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Contacts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutContactsMutationKey() {
  return ['Contacts', '/Contacts', 'PUT'] as const
}

export function getPutContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Contacts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Contacts.put>[0]
      options?: Parameters<typeof client.Contacts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Contacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Contacts.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Contacts.put>[0]
          options?: Parameters<typeof client.Contacts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostContactsMutationKey() {
  return ['Contacts', '/Contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Contacts.post>[0]
      options?: Parameters<typeof client.Contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Contacts.post>[0]
          options?: Parameters<typeof client.Contacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getContactsContactNumberQueryKey(params: Parameters<typeof client.Contacts>[0]) {
  return ['Contacts', '/Contacts/{ContactNumber}', params] as const
}

export function getContactsContactNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactNumberQueryKey>
  >({
    queryKey: getContactsContactNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getContactsContactIDQueryKey(params: Parameters<typeof client.Contacts>[0]) {
  return ['Contacts', '/Contacts/{ContactID}', params] as const
}

export function getContactsContactIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIDQueryKey>
  >({
    queryKey: getContactsContactIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsContactIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostContactsContactIDMutationKey() {
  return ['Contacts', '/Contacts/{ContactID}', 'POST'] as const
}

export function getPostContactsContactIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Contacts>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Contacts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Contacts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostContactsContactID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Contacts>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Contacts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getContactsContactIDAttachmentsQueryKey(
  params: Parameters<typeof client.Contacts>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments', params] as const
}

export function getContactsContactIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: Parameters<ReturnType<typeof client.Contacts>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIDAttachmentsQueryKey>
  >({
    queryKey: getContactsContactIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Contacts>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIDAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getContactsContactIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{AttachmentID}', params, params2] as const
}

export function getContactsContactIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getContactsContactIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getContactsContactIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getContactsContactIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{FileName}', params, params2] as const
}

export function getContactsContactIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getContactsContactIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getContactsContactIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutContactsContactIDAttachmentsFileNameMutationKey() {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutContactsContactIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsContactIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Contacts(params).Attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutContactsContactIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactsContactIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostContactsContactIDAttachmentsFileNameMutationKey() {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{FileName}', 'POST'] as const
}

export function getPostContactsContactIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Contacts(params).Attachments(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostContactsContactIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getContactsContactIDCISSettingsQueryKey(
  params: Parameters<typeof client.Contacts>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/CISSettings', params] as const
}

export function getContactsContactIDCISSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: Parameters<ReturnType<typeof client.Contacts>['CISSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIDCISSettingsQueryKey>
  >({
    queryKey: getContactsContactIDCISSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .CISSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactIDCISSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIDCISSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Contacts>['CISSettings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIDCISSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getContactsContactIDHistoryQueryKey(params: Parameters<typeof client.Contacts>[0]) {
  return ['Contacts', '/Contacts/{ContactID}/History', params] as const
}

export function getContactsContactIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: Parameters<ReturnType<typeof client.Contacts>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIDHistoryQueryKey>
  >({
    queryKey: getContactsContactIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Contacts(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactsContactIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Contacts>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutContactsContactIDHistoryMutationKey() {
  return ['Contacts', '/Contacts/{ContactID}/History', 'PUT'] as const
}

export function getPutContactsContactIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsContactIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Contacts(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutContactsContactIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Contacts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactsContactIDHistoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getContactGroupsQueryKey(options?: Parameters<typeof client.ContactGroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ContactGroups', '/ContactGroups', keyArgs] as const
}

export function getContactGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.ContactGroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactGroupsQueryKey>
  >({
    queryKey: getContactGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ContactGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectContactGroups<
  TData = Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ContactGroups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutContactGroupsMutationKey() {
  return ['ContactGroups', '/ContactGroups', 'PUT'] as const
}

export function getPutContactGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ContactGroups.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ContactGroups.put>[0]
      options?: Parameters<typeof client.ContactGroups.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ContactGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutContactGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ContactGroups.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ContactGroups.put>[0]
          options?: Parameters<typeof client.ContactGroups.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getContactGroupsContactGroupIDQueryKey(
  params: Parameters<typeof client.ContactGroups>[0],
) {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}', params] as const
}

export function getContactGroupsContactGroupIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: Parameters<ReturnType<typeof client.ContactGroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactGroupsContactGroupIDQueryKey>
  >({
    queryKey: getContactGroupsContactGroupIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ContactGroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectContactGroupsContactGroupID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ContactGroups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactGroupsContactGroupIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ContactGroups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactGroupsContactGroupIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostContactGroupsContactGroupIDMutationKey() {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}', 'POST'] as const
}

export function getPostContactGroupsContactGroupIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ContactGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ContactGroups>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ContactGroups>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactGroupsContactGroupIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ContactGroups(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostContactGroupsContactGroupID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ContactGroups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ContactGroups>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ContactGroups>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactGroupsContactGroupIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutContactGroupsContactGroupIDContactsMutationKey() {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}/Contacts', 'PUT'] as const
}

export function getPutContactGroupsContactGroupIDContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ContactGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactGroupsContactGroupIDContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ContactGroups(params).Contacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutContactGroupsContactGroupIDContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ContactGroups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactGroupsContactGroupIDContactsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteContactGroupsContactGroupIDContactsMutationKey() {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}/Contacts', 'DELETE'] as const
}

export function getDeleteContactGroupsContactGroupIDContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ContactGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactGroupsContactGroupIDContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ContactGroups(params).Contacts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteContactGroupsContactGroupIDContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ContactGroups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContactGroupsContactGroupIDContactsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteContactGroupsContactGroupIDContactsContactIDMutationKey() {
  return [
    'ContactGroups',
    '/ContactGroups/{ContactGroupID}/Contacts/{ContactID}',
    'DELETE',
  ] as const
}

export function getDeleteContactGroupsContactGroupIDContactsContactIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  params2: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactGroupsContactGroupIDContactsContactIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ContactGroups(params)
        .Contacts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteContactGroupsContactGroupIDContactsContactID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ContactGroups>[0],
  params2: () => Parameters<ReturnType<typeof client.ContactGroups>['Contacts']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContactGroupsContactGroupIDContactsContactIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCreditNotesQueryKey(options?: Parameters<typeof client.CreditNotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['CreditNotes', '/CreditNotes', keyArgs] as const
}

export function getCreditNotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(options?: Parameters<typeof client.CreditNotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesQueryKey>
  >({
    queryKey: getCreditNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.CreditNotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CreditNotes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreditNotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutCreditNotesMutationKey() {
  return ['CreditNotes', '/CreditNotes', 'PUT'] as const
}

export function getPutCreditNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreditNotes.put>[0]
      options?: Parameters<typeof client.CreditNotes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreditNotes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.CreditNotes.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.CreditNotes.put>[0]
          options?: Parameters<typeof client.CreditNotes.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCreditNotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCreditNotesMutationKey() {
  return ['CreditNotes', '/CreditNotes', 'POST'] as const
}

export function getPostCreditNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreditNotes.post>[0]
      options?: Parameters<typeof client.CreditNotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreditNotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.CreditNotes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.CreditNotes.post>[0]
          options?: Parameters<typeof client.CreditNotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreditNotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCreditNotesCreditNoteIDQueryKey(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}', params, keyArgs] as const
}

export function getCreditNotesCreditNoteIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesCreditNoteIDQueryKey>
  >({
    queryKey: getCreditNotesCreditNoteIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotesCreditNoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesCreditNoteIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCreditNotesCreditNoteIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCreditNotesCreditNoteIDMutationKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}', 'POST'] as const
}

export function getPostCreditNotesCreditNoteIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.CreditNotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.CreditNotes>['post']>[0]
      options?: Parameters<ReturnType<typeof client.CreditNotes>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesCreditNoteIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreditNotes(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCreditNotesCreditNoteID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.CreditNotes>['post']>[0]
          options?: Parameters<ReturnType<typeof client.CreditNotes>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreditNotesCreditNoteIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCreditNotesCreditNoteIDAttachmentsQueryKey(
  params: Parameters<typeof client.CreditNotes>[0],
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments', params] as const
}

export function getCreditNotesCreditNoteIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsQueryKey>
  >({
    queryKey: getCreditNotesCreditNoteIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotesCreditNoteIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCreditNotesCreditNoteIDAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
) {
  return [
    'CreditNotes',
    '/CreditNotes/{CreditNoteID}/Attachments/{AttachmentID}',
    params,
    params2,
  ] as const
}

export function getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotesCreditNoteIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  params2: () => Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
) {
  return [
    'CreditNotes',
    '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    params,
    params2,
  ] as const
}

export function getCreditNotesCreditNoteIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotesCreditNoteIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  params2: () => Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCreditNotesCreditNoteIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutCreditNotesCreditNoteIDAttachmentsFileNameMutationKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutCreditNotesCreditNoteIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreditNotesCreditNoteIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .Attachments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCreditNotesCreditNoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  params2: () => Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCreditNotesCreditNoteIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCreditNotesCreditNoteIDAttachmentsFileNameMutationKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments/{FileName}', 'POST'] as const
}

export function getPostCreditNotesCreditNoteIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesCreditNoteIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .Attachments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCreditNotesCreditNoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  params2: () => Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreditNotesCreditNoteIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCreditNotesCreditNoteIDPdfQueryKey(
  params: Parameters<typeof client.CreditNotes>[0],
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/pdf', params] as const
}

export function getCreditNotesCreditNoteIDPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.CreditNotes>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesCreditNoteIDPdfQueryKey>
  >({
    queryKey: getCreditNotesCreditNoteIDPdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotesCreditNoteIDPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesCreditNoteIDPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.CreditNotes>['pdf']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCreditNotesCreditNoteIDPdfQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutCreditNotesCreditNoteIDAllocationsMutationKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Allocations', 'PUT'] as const
}

export function getPutCreditNotesCreditNoteIDAllocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.CreditNotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreditNotesCreditNoteIDAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreditNotes(params).Allocations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCreditNotesCreditNoteIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[0]
          options?: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCreditNotesCreditNoteIDAllocationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDMutationKey() {
  return [
    'CreditNotes',
    '/CreditNotes/{CreditNoteID}/Allocations/{AllocationID}',
    'DELETE',
  ] as const
}

export function getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .Allocations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCreditNotesCreditNoteIDAllocationsAllocationID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  params2: () => Parameters<ReturnType<typeof client.CreditNotes>['Allocations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCreditNotesCreditNoteIDHistoryQueryKey(
  params: Parameters<typeof client.CreditNotes>[0],
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/History', params] as const
}

export function getCreditNotesCreditNoteIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesCreditNoteIDHistoryQueryKey>
  >({
    queryKey: getCreditNotesCreditNoteIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .CreditNotes(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCreditNotesCreditNoteIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesCreditNoteIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCreditNotesCreditNoteIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutCreditNotesCreditNoteIDHistoryMutationKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/History', 'PUT'] as const
}

export function getPutCreditNotesCreditNoteIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.CreditNotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreditNotesCreditNoteIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreditNotes(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCreditNotesCreditNoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.CreditNotes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCreditNotesCreditNoteIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCurrenciesQueryKey(options?: Parameters<typeof client.Currencies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Currencies', '/Currencies', keyArgs] as const
}

export function getCurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(options?: Parameters<typeof client.Currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurrenciesQueryKey>
  >({
    queryKey: getCurrenciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Currencies.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCurrenciesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutCurrenciesMutationKey() {
  return ['Currencies', '/Currencies', 'PUT'] as const
}

export function getPutCurrenciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Currencies.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Currencies.put>[0]
      options?: Parameters<typeof client.Currencies.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCurrenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Currencies.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Currencies.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Currencies.put>[0]
          options?: Parameters<typeof client.Currencies.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCurrenciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getExpenseClaimsQueryKey(options?: Parameters<typeof client.ExpenseClaims.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ExpenseClaims', '/ExpenseClaims', keyArgs] as const
}

export function getExpenseClaimsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(options?: Parameters<typeof client.ExpenseClaims.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExpenseClaimsQueryKey>
  >({
    queryKey: getExpenseClaimsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ExpenseClaims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExpenseClaims<
  TData = Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExpenseClaimsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ExpenseClaims.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExpenseClaimsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutExpenseClaimsMutationKey() {
  return ['ExpenseClaims', '/ExpenseClaims', 'PUT'] as const
}

export function getPutExpenseClaimsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ExpenseClaims.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ExpenseClaims.put>[0]
      options?: Parameters<typeof client.ExpenseClaims.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExpenseClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ExpenseClaims.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutExpenseClaims<
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ExpenseClaims.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ExpenseClaims.put>[0]
          options?: Parameters<typeof client.ExpenseClaims.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutExpenseClaimsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getExpenseClaimsExpenseClaimIDQueryKey(
  params: Parameters<typeof client.ExpenseClaims>[0],
) {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}', params] as const
}

export function getExpenseClaimsExpenseClaimIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: Parameters<ReturnType<typeof client.ExpenseClaims>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExpenseClaimsExpenseClaimIDQueryKey>
  >({
    queryKey: getExpenseClaimsExpenseClaimIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ExpenseClaims(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectExpenseClaimsExpenseClaimID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ExpenseClaims>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExpenseClaimsExpenseClaimIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ExpenseClaims>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExpenseClaimsExpenseClaimIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostExpenseClaimsExpenseClaimIDMutationKey() {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}', 'POST'] as const
}

export function getPostExpenseClaimsExpenseClaimIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ExpenseClaims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExpenseClaimsExpenseClaimIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ExpenseClaims(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostExpenseClaimsExpenseClaimID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ExpenseClaims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExpenseClaimsExpenseClaimIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getExpenseClaimsExpenseClaimIDHistoryQueryKey(
  params: Parameters<typeof client.ExpenseClaims>[0],
) {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}/History', params] as const
}

export function getExpenseClaimsExpenseClaimIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExpenseClaimsExpenseClaimIDHistoryQueryKey>
  >({
    queryKey: getExpenseClaimsExpenseClaimIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ExpenseClaims(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectExpenseClaimsExpenseClaimIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ExpenseClaims>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExpenseClaimsExpenseClaimIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExpenseClaimsExpenseClaimIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutExpenseClaimsExpenseClaimIDHistoryMutationKey() {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}/History', 'PUT'] as const
}

export function getPutExpenseClaimsExpenseClaimIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ExpenseClaims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExpenseClaimsExpenseClaimIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ExpenseClaims(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutExpenseClaimsExpenseClaimIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ExpenseClaims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutExpenseClaimsExpenseClaimIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInvoicesQueryKey(options?: Parameters<typeof client.Invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Invoices', '/Invoices', keyArgs] as const
}

export function getInvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.Invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesQueryKey>
  >({
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Invoices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutInvoicesMutationKey() {
  return ['Invoices', '/Invoices', 'PUT'] as const
}

export function getPutInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Invoices.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Invoices.put>[0]
      options?: Parameters<typeof client.Invoices.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Invoices.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Invoices.put>[0]
          options?: Parameters<typeof client.Invoices.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostInvoicesMutationKey() {
  return ['Invoices', '/Invoices', 'POST'] as const
}

export function getPostInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Invoices.post>[0]
      options?: Parameters<typeof client.Invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Invoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Invoices.post>[0]
          options?: Parameters<typeof client.Invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInvoicesInvoiceIDQueryKey(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Invoices', '/Invoices/{InvoiceID}', params, keyArgs] as const
}

export function getInvoicesInvoiceIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvoicesInvoiceIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostInvoicesInvoiceIDMutationKey() {
  return ['Invoices', '/Invoices/{InvoiceID}', 'POST'] as const
}

export function getPostInvoicesInvoiceIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Invoices>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Invoices>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesInvoiceIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostInvoicesInvoiceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Invoices>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Invoices>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInvoicesInvoiceIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInvoicesInvoiceIDPdfQueryKey(params: Parameters<typeof client.Invoices>[0]) {
  return ['Invoices', '/Invoices/{InvoiceID}/pdf', params] as const
}

export function getInvoicesInvoiceIDPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDPdfQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDPdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceIDPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Invoices>['pdf']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInvoicesInvoiceIDPdfQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getInvoicesInvoiceIDAttachmentsQueryKey(
  params: Parameters<typeof client.Invoices>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments', params] as const
}

export function getInvoicesInvoiceIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDAttachmentsQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Invoices>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInvoicesInvoiceIDAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{AttachmentID}', params, params2] as const
}

export function getInvoicesInvoiceIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInvoicesInvoiceIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getInvoicesInvoiceIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{FileName}', params, params2] as const
}

export function getInvoicesInvoiceIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInvoicesInvoiceIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutInvoicesInvoiceIDAttachmentsFileNameMutationKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutInvoicesInvoiceIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesInvoiceIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices(params).Attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutInvoicesInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInvoicesInvoiceIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostInvoicesInvoiceIDAttachmentsFileNameMutationKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{FileName}', 'POST'] as const
}

export function getPostInvoicesInvoiceIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesInvoiceIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices(params).Attachments(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostInvoicesInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInvoicesInvoiceIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInvoicesInvoiceIDOnlineInvoiceQueryKey(
  params: Parameters<typeof client.Invoices>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/OnlineInvoice', params] as const
}

export function getInvoicesInvoiceIDOnlineInvoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDOnlineInvoiceQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDOnlineInvoiceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .OnlineInvoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceIDOnlineInvoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDOnlineInvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInvoicesInvoiceIDOnlineInvoiceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostInvoicesInvoiceIDEmailMutationKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/Email', 'POST'] as const
}

export function getPostInvoicesInvoiceIDEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesInvoiceIDEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices(params).Email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostInvoicesInvoiceIDEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInvoicesInvoiceIDEmailMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInvoicesInvoiceIDHistoryQueryKey(params: Parameters<typeof client.Invoices>[0]) {
  return ['Invoices', '/Invoices/{InvoiceID}/History', params] as const
}

export function getInvoicesInvoiceIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesInvoiceIDHistoryQueryKey>
  >({
    queryKey: getInvoicesInvoiceIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Invoices(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoicesInvoiceIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesInvoiceIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Invoices>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInvoicesInvoiceIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutInvoicesInvoiceIDHistoryMutationKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/History', 'PUT'] as const
}

export function getPutInvoicesInvoiceIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesInvoiceIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Invoices(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutInvoicesInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInvoicesInvoiceIDHistoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInvoiceRemindersSettingsQueryKey() {
  return ['InvoiceReminders', '/InvoiceReminders/Settings'] as const
}

export function getInvoiceRemindersSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>['error'], null>,
>(options?: Parameters<typeof client.InvoiceReminders.Settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoiceRemindersSettingsQueryKey>
  >({
    queryKey: getInvoiceRemindersSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.InvoiceReminders.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectInvoiceRemindersSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoiceRemindersSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.InvoiceReminders.Settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvoiceRemindersSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getItemsQueryKey(options?: Parameters<typeof client.Items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items', keyArgs] as const
}

export function getItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsQueryKey>
  >({
    queryKey: getItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectItems<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutItemsMutationKey() {
  return ['Items', '/Items', 'PUT'] as const
}

export function getPutItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Items.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Items.put>[0]
      options?: Parameters<typeof client.Items.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Items.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Items.put>[0]
          options?: Parameters<typeof client.Items.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostItemsMutationKey() {
  return ['Items', '/Items', 'POST'] as const
}

export function getPostItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Items.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Items.post>[0]
      options?: Parameters<typeof client.Items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Items.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Items.post>[0]
          options?: Parameters<typeof client.Items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getItemsItemIDQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{ItemID}', params, keyArgs] as const
}

export function getItemsItemIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIDQueryKey>
  >({
    queryKey: getItemsItemIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectItemsItemID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsItemIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsItemIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostItemsItemIDMutationKey() {
  return ['Items', '/Items/{ItemID}', 'POST'] as const
}

export function getPostItemsItemIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Items>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Items>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostItemsItemIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteItemsItemIDMutationKey() {
  return ['Items', '/Items/{ItemID}', 'DELETE'] as const
}

export function getDeleteItemsItemIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsItemIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteItemsItemIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getItemsItemIDHistoryQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{ItemID}/History', params] as const
}

export function getItemsItemIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIDHistoryQueryKey>
  >({
    queryKey: getItemsItemIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectItemsItemIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsItemIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutItemsItemIDHistoryMutationKey() {
  return ['Items', '/Items/{ItemID}/History', 'PUT'] as const
}

export function getPutItemsItemIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Items>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItemsItemIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutItemsItemIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Items>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Items>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutItemsItemIDHistoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getJournalsQueryKey(options?: Parameters<typeof client.Journals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Journals', '/Journals', keyArgs] as const
}

export function getJournalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(options?: Parameters<typeof client.Journals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJournalsQueryKey>
  >({
    queryKey: getJournalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Journals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectJournals<
  TData = Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Journals.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJournalsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getJournalsJournalIDQueryKey(params: Parameters<typeof client.Journals>[0]) {
  return ['Journals', '/Journals/{JournalID}', params] as const
}

export function getJournalsJournalIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: Parameters<ReturnType<typeof client.Journals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJournalsJournalIDQueryKey>
  >({
    queryKey: getJournalsJournalIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Journals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectJournalsJournalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Journals>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJournalsJournalIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Journals>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJournalsJournalIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getJournalsJournalNumberQueryKey(params: Parameters<typeof client.Journals>[0]) {
  return ['Journals', '/Journals/{JournalNumber}', params] as const
}

export function getJournalsJournalNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: Parameters<ReturnType<typeof client.Journals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJournalsJournalNumberQueryKey>
  >({
    queryKey: getJournalsJournalNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Journals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectJournalsJournalNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Journals>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJournalsJournalNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Journals>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJournalsJournalNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLinkedTransactionsQueryKey(
  options?: Parameters<typeof client.LinkedTransactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LinkedTransactions', '/LinkedTransactions', keyArgs] as const
}

export function getLinkedTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LinkedTransactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.get>>['error'], null>,
>(options?: Parameters<typeof client.LinkedTransactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinkedTransactionsQueryKey>
  >({
    queryKey: getLinkedTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LinkedTransactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLinkedTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LinkedTransactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinkedTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LinkedTransactions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinkedTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutLinkedTransactionsMutationKey() {
  return ['LinkedTransactions', '/LinkedTransactions', 'PUT'] as const
}

export function getPutLinkedTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LinkedTransactions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LinkedTransactions.put>[0]
      options?: Parameters<typeof client.LinkedTransactions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinkedTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LinkedTransactions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutLinkedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.LinkedTransactions.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.LinkedTransactions.put>[0]
          options?: Parameters<typeof client.LinkedTransactions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinkedTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLinkedTransactionsLinkedTransactionIDQueryKey(
  params: Parameters<typeof client.LinkedTransactions>[0],
) {
  return ['LinkedTransactions', '/LinkedTransactions/{LinkedTransactionID}', params] as const
}

export function getLinkedTransactionsLinkedTransactionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: Parameters<ReturnType<typeof client.LinkedTransactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinkedTransactionsLinkedTransactionIDQueryKey>
  >({
    queryKey: getLinkedTransactionsLinkedTransactionIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .LinkedTransactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLinkedTransactionsLinkedTransactionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LinkedTransactions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLinkedTransactionsLinkedTransactionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LinkedTransactions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLinkedTransactionsLinkedTransactionIDQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostLinkedTransactionsLinkedTransactionIDMutationKey() {
  return ['LinkedTransactions', '/LinkedTransactions/{LinkedTransactionID}', 'POST'] as const
}

export function getPostLinkedTransactionsLinkedTransactionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LinkedTransactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkedTransactionsLinkedTransactionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LinkedTransactions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LinkedTransactions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLinkedTransactionsLinkedTransactionIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLinkedTransactionsLinkedTransactionIDMutationKey() {
  return ['LinkedTransactions', '/LinkedTransactions/{LinkedTransactionID}', 'DELETE'] as const
}

export function getDeleteLinkedTransactionsLinkedTransactionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LinkedTransactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLinkedTransactionsLinkedTransactionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LinkedTransactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LinkedTransactions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLinkedTransactionsLinkedTransactionIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getManualJournalsQueryKey(
  options?: Parameters<typeof client.ManualJournals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ManualJournals', '/ManualJournals', keyArgs] as const
}

export function getManualJournalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(options?: Parameters<typeof client.ManualJournals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getManualJournalsQueryKey>
  >({
    queryKey: getManualJournalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ManualJournals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectManualJournals<
  TData = Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ManualJournals.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getManualJournalsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutManualJournalsMutationKey() {
  return ['ManualJournals', '/ManualJournals', 'PUT'] as const
}

export function getPutManualJournalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ManualJournals.put>[0]
      options?: Parameters<typeof client.ManualJournals.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutManualJournalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ManualJournals.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ManualJournals.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ManualJournals.put>[0]
          options?: Parameters<typeof client.ManualJournals.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutManualJournalsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostManualJournalsMutationKey() {
  return ['ManualJournals', '/ManualJournals', 'POST'] as const
}

export function getPostManualJournalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ManualJournals.post>[0]
      options?: Parameters<typeof client.ManualJournals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManualJournalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ManualJournals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ManualJournals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ManualJournals.post>[0]
          options?: Parameters<typeof client.ManualJournals.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostManualJournalsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getManualJournalsManualJournalIDQueryKey(
  params: Parameters<typeof client.ManualJournals>[0],
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}', params] as const
}

export function getManualJournalsManualJournalIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: Parameters<ReturnType<typeof client.ManualJournals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManualJournalsManualJournalIDQueryKey>
  >({
    queryKey: getManualJournalsManualJournalIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectManualJournalsManualJournalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsManualJournalIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ManualJournals>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManualJournalsManualJournalIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostManualJournalsManualJournalIDMutationKey() {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}', 'POST'] as const
}

export function getPostManualJournalsManualJournalIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ManualJournals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ManualJournals>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ManualJournals>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManualJournalsManualJournalIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ManualJournals(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostManualJournalsManualJournalID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ManualJournals>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ManualJournals>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostManualJournalsManualJournalIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getManualJournalsManualJournalIDAttachmentsQueryKey(
  params: Parameters<typeof client.ManualJournals>[0],
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/Attachments', params] as const
}

export function getManualJournalsManualJournalIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManualJournalsManualJournalIDAttachmentsQueryKey>
  >({
    queryKey: getManualJournalsManualJournalIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectManualJournalsManualJournalIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsManualJournalIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManualJournalsManualJournalIDAttachmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
) {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{AttachmentID}',
    params,
    params2,
  ] as const
}

export function getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectManualJournalsManualJournalIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  params2: () => Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getManualJournalsManualJournalIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
) {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    params,
    params2,
  ] as const
}

export function getManualJournalsManualJournalIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManualJournalsManualJournalIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getManualJournalsManualJournalIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectManualJournalsManualJournalIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  params2: () => Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsManualJournalIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getManualJournalsManualJournalIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutManualJournalsManualJournalIDAttachmentsFileNameMutationKey() {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function getPutManualJournalsManualJournalIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutManualJournalsManualJournalIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .Attachments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutManualJournalsManualJournalIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  params2: () => Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutManualJournalsManualJournalIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostManualJournalsManualJournalIDAttachmentsFileNameMutationKey() {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function getPostManualJournalsManualJournalIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManualJournalsManualJournalIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .Attachments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostManualJournalsManualJournalIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  params2: () => Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostManualJournalsManualJournalIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getManualJournalsManualJournalIDHistoryQueryKey(
  params: Parameters<typeof client.ManualJournals>[0],
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/History', params] as const
}

export function getManualJournalsManualJournalIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManualJournalsManualJournalIDHistoryQueryKey>
  >({
    queryKey: getManualJournalsManualJournalIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ManualJournals(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectManualJournalsManualJournalIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsManualJournalIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManualJournalsManualJournalIDHistoryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutManualJournalsManualJournalIDHistoryMutationKey() {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/History', 'PUT'] as const
}

export function getPutManualJournalsManualJournalIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ManualJournals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutManualJournalsManualJournalIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ManualJournals(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutManualJournalsManualJournalIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ManualJournals>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutManualJournalsManualJournalIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrganisationQueryKey() {
  return ['Organisation', '/Organisation'] as const
}

export function getOrganisationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(options?: Parameters<typeof client.Organisation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationQueryKey>
  >({
    queryKey: getOrganisationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Organisation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganisation<
  TData = Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Organisation.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganisationQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrganisationActionsQueryKey() {
  return ['Organisation', '/Organisation/Actions'] as const
}

export function getOrganisationActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.Actions.get>>['error'], null>,
>(options?: Parameters<typeof client.Organisation.Actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Organisation.Actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationActionsQueryKey>
  >({
    queryKey: getOrganisationActionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Organisation.Actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganisationActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.Actions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Organisation.Actions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganisationActionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrganisationOrganisationIDCISSettingsQueryKey(
  params: Parameters<typeof client.Organisation>[0],
) {
  return ['Organisation', '/Organisation/{OrganisationID}/CISSettings', params] as const
}

export function getOrganisationOrganisationIDCISSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Organisation>[0],
  options?: Parameters<ReturnType<typeof client.Organisation>['CISSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationOrganisationIDCISSettingsQueryKey>
  >({
    queryKey: getOrganisationOrganisationIDCISSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Organisation(params)
        .CISSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganisationOrganisationIDCISSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Organisation>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationOrganisationIDCISSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Organisation>['CISSettings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationOrganisationIDCISSettingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getOverpaymentsQueryKey(options?: Parameters<typeof client.Overpayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Overpayments', '/Overpayments', keyArgs] as const
}

export function getOverpaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(options?: Parameters<typeof client.Overpayments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOverpaymentsQueryKey>
  >({
    queryKey: getOverpaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Overpayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOverpayments<
  TData = Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOverpaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Overpayments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOverpaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOverpaymentsOverpaymentIDQueryKey(
  params: Parameters<typeof client.Overpayments>[0],
) {
  return ['Overpayments', '/Overpayments/{OverpaymentID}', params] as const
}

export function getOverpaymentsOverpaymentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: Parameters<ReturnType<typeof client.Overpayments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOverpaymentsOverpaymentIDQueryKey>
  >({
    queryKey: getOverpaymentsOverpaymentIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Overpayments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOverpaymentsOverpaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Overpayments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverpaymentsOverpaymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Overpayments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOverpaymentsOverpaymentIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutOverpaymentsOverpaymentIDAllocationsMutationKey() {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/Allocations', 'PUT'] as const
}

export function getPutOverpaymentsOverpaymentIDAllocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Overpayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOverpaymentsOverpaymentIDAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Overpayments(params).Allocations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOverpaymentsOverpaymentIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Overpayments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOverpaymentsOverpaymentIDAllocationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDMutationKey() {
  return [
    'Overpayments',
    '/Overpayments/{OverpaymentID}/Allocations/{AllocationID}',
    'DELETE',
  ] as const
}

export function getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Overpayments>[0],
  params2: Parameters<ReturnType<typeof client.Overpayments>['Allocations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Overpayments(params)
        .Allocations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOverpaymentsOverpaymentIDAllocationsAllocationID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Overpayments>[0],
  params2: () => Parameters<ReturnType<typeof client.Overpayments>['Allocations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOverpaymentsOverpaymentIDHistoryQueryKey(
  params: Parameters<typeof client.Overpayments>[0],
) {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/History', params] as const
}

export function getOverpaymentsOverpaymentIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: Parameters<ReturnType<typeof client.Overpayments>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOverpaymentsOverpaymentIDHistoryQueryKey>
  >({
    queryKey: getOverpaymentsOverpaymentIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Overpayments(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOverpaymentsOverpaymentIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Overpayments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverpaymentsOverpaymentIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Overpayments>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOverpaymentsOverpaymentIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutOverpaymentsOverpaymentIDHistoryMutationKey() {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/History', 'PUT'] as const
}

export function getPutOverpaymentsOverpaymentIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Overpayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOverpaymentsOverpaymentIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Overpayments(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOverpaymentsOverpaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Overpayments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOverpaymentsOverpaymentIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPaymentsQueryKey(options?: Parameters<typeof client.Payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Payments', '/Payments', keyArgs] as const
}

export function getPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(options?: Parameters<typeof client.Payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsQueryKey>
  >({
    queryKey: getPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPayments<
  TData = Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Payments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutPaymentsMutationKey() {
  return ['Payments', '/Payments', 'PUT'] as const
}

export function getPutPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Payments.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Payments.put>[0]
      options?: Parameters<typeof client.Payments.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Payments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Payments.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Payments.put>[0]
          options?: Parameters<typeof client.Payments.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPaymentsMutationKey() {
  return ['Payments', '/Payments', 'POST'] as const
}

export function getPostPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Payments.post>[0]
      options?: Parameters<typeof client.Payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Payments.post>[0]
          options?: Parameters<typeof client.Payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPaymentsPaymentIDQueryKey(params: Parameters<typeof client.Payments>[0]) {
  return ['Payments', '/Payments/{PaymentID}', params] as const
}

export function getPaymentsPaymentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: Parameters<ReturnType<typeof client.Payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsPaymentIDQueryKey>
  >({
    queryKey: getPaymentsPaymentIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPaymentsPaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Payments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsPaymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsPaymentIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostPaymentsPaymentIDMutationKey() {
  return ['Payments', '/Payments/{PaymentID}', 'POST'] as const
}

export function getPostPaymentsPaymentIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Payments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Payments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsPaymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Payments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPaymentsPaymentID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Payments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Payments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentsPaymentIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPaymentsPaymentIDHistoryQueryKey(params: Parameters<typeof client.Payments>[0]) {
  return ['Payments', '/Payments/{PaymentID}/History', params] as const
}

export function getPaymentsPaymentIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: Parameters<ReturnType<typeof client.Payments>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsPaymentIDHistoryQueryKey>
  >({
    queryKey: getPaymentsPaymentIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Payments(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPaymentsPaymentIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Payments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsPaymentIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payments>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentsPaymentIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutPaymentsPaymentIDHistoryMutationKey() {
  return ['Payments', '/Payments/{PaymentID}/History', 'PUT'] as const
}

export function getPutPaymentsPaymentIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Payments>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Payments>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentsPaymentIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Payments(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPaymentsPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Payments>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Payments>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPaymentsPaymentIDHistoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPaymentServicesQueryKey() {
  return ['PaymentServices', '/PaymentServices'] as const
}

export function getPaymentServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(options?: Parameters<typeof client.PaymentServices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentServicesQueryKey>
  >({
    queryKey: getPaymentServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PaymentServices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPaymentServices<
  TData = Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PaymentServices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentServicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutPaymentServicesMutationKey() {
  return ['PaymentServices', '/PaymentServices', 'PUT'] as const
}

export function getPutPaymentServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PaymentServices.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PaymentServices.put>[0]
      options?: Parameters<typeof client.PaymentServices.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PaymentServices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPaymentServices<
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PaymentServices.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PaymentServices.put>[0]
          options?: Parameters<typeof client.PaymentServices.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPaymentServicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPrepaymentsQueryKey(options?: Parameters<typeof client.Prepayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Prepayments', '/Prepayments', keyArgs] as const
}

export function getPrepaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(options?: Parameters<typeof client.Prepayments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrepaymentsQueryKey>
  >({
    queryKey: getPrepaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Prepayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPrepayments<
  TData = Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Prepayments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPrepaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPrepaymentsPrepaymentIDQueryKey(
  params: Parameters<typeof client.Prepayments>[0],
) {
  return ['Prepayments', '/Prepayments/{PrepaymentID}', params] as const
}

export function getPrepaymentsPrepaymentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: Parameters<ReturnType<typeof client.Prepayments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrepaymentsPrepaymentIDQueryKey>
  >({
    queryKey: getPrepaymentsPrepaymentIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Prepayments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPrepaymentsPrepaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Prepayments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaymentsPrepaymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Prepayments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPrepaymentsPrepaymentIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutPrepaymentsPrepaymentIDAllocationsMutationKey() {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/Allocations', 'PUT'] as const
}

export function getPutPrepaymentsPrepaymentIDAllocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Prepayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrepaymentsPrepaymentIDAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Prepayments(params).Allocations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPrepaymentsPrepaymentIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Prepayments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPrepaymentsPrepaymentIDAllocationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDMutationKey() {
  return [
    'Prepayments',
    '/Prepayments/{PrepaymentID}/Allocations/{AllocationID}',
    'DELETE',
  ] as const
}

export function getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Prepayments>[0],
  params2: Parameters<ReturnType<typeof client.Prepayments>['Allocations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Prepayments(params)
        .Allocations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePrepaymentsPrepaymentIDAllocationsAllocationID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Prepayments>[0],
  params2: () => Parameters<ReturnType<typeof client.Prepayments>['Allocations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPrepaymentsPrepaymentIDHistoryQueryKey(
  params: Parameters<typeof client.Prepayments>[0],
) {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/History', params] as const
}

export function getPrepaymentsPrepaymentIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: Parameters<ReturnType<typeof client.Prepayments>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrepaymentsPrepaymentIDHistoryQueryKey>
  >({
    queryKey: getPrepaymentsPrepaymentIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Prepayments(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPrepaymentsPrepaymentIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Prepayments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaymentsPrepaymentIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Prepayments>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPrepaymentsPrepaymentIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutPrepaymentsPrepaymentIDHistoryMutationKey() {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/History', 'PUT'] as const
}

export function getPutPrepaymentsPrepaymentIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Prepayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrepaymentsPrepaymentIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Prepayments(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPrepaymentsPrepaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Prepayments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPrepaymentsPrepaymentIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPurchaseOrdersQueryKey(
  options?: Parameters<typeof client.PurchaseOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PurchaseOrders', '/PurchaseOrders', keyArgs] as const
}

export function getPurchaseOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(options?: Parameters<typeof client.PurchaseOrders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersQueryKey>
  >({
    queryKey: getPurchaseOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PurchaseOrders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PurchaseOrders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPurchaseOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutPurchaseOrdersMutationKey() {
  return ['PurchaseOrders', '/PurchaseOrders', 'PUT'] as const
}

export function getPutPurchaseOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PurchaseOrders.put>[0]
      options?: Parameters<typeof client.PurchaseOrders.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PurchaseOrders.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PurchaseOrders.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PurchaseOrders.put>[0]
          options?: Parameters<typeof client.PurchaseOrders.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPurchaseOrdersMutationKey() {
  return ['PurchaseOrders', '/PurchaseOrders', 'POST'] as const
}

export function getPostPurchaseOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PurchaseOrders.post>[0]
      options?: Parameters<typeof client.PurchaseOrders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PurchaseOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PurchaseOrders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PurchaseOrders.post>[0]
          options?: Parameters<typeof client.PurchaseOrders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderIDPdfQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/pdf', params] as const
}

export function getPurchaseOrdersPurchaseOrderIDPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderIDPdfQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderIDPdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderIDPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderIDPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPurchaseOrdersPurchaseOrderIDPdfQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderIDQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}', params] as const
}

export function getPurchaseOrdersPurchaseOrderIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderIDQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPurchaseOrdersPurchaseOrderIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostPurchaseOrdersPurchaseOrderIDMutationKey() {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}', 'POST'] as const
}

export function getPostPurchaseOrdersPurchaseOrderIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.PurchaseOrders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[0]
      options?: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurchaseOrdersPurchaseOrderIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PurchaseOrders(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPurchaseOrdersPurchaseOrderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[0]
          options?: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPurchaseOrdersPurchaseOrderIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderNumberQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderNumber}', params] as const
}

export function getPurchaseOrdersPurchaseOrderNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderNumberQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPurchaseOrdersPurchaseOrderNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderIDHistoryQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/History', params] as const
}

export function getPurchaseOrdersPurchaseOrderIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderIDHistoryQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPurchaseOrdersPurchaseOrderIDHistoryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutPurchaseOrdersPurchaseOrderIDHistoryMutationKey() {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/History', 'PUT'] as const
}

export function getPutPurchaseOrdersPurchaseOrderIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.PurchaseOrders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPurchaseOrdersPurchaseOrderIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PurchaseOrders(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPurchaseOrdersPurchaseOrderIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPurchaseOrdersPurchaseOrderIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/Attachments', params] as const
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
) {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{AttachmentID}',
    params,
    params2,
  ] as const
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  params2: () => Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
) {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    params,
    params2,
  ] as const
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  params2: () => Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationKey() {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .Attachments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  params2: () => Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationKey() {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .PurchaseOrders(params)
        .Attachments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.PurchaseOrders>[0],
  params2: () => Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQuotesQueryKey(options?: Parameters<typeof client.Quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Quotes', '/Quotes', keyArgs] as const
}

export function getQuotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(options?: Parameters<typeof client.Quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQueryKey>
  >({
    queryKey: getQuotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Quotes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutQuotesMutationKey() {
  return ['Quotes', '/Quotes', 'PUT'] as const
}

export function getPutQuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Quotes.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Quotes.put>[0]
      options?: Parameters<typeof client.Quotes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Quotes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Quotes.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Quotes.put>[0]
          options?: Parameters<typeof client.Quotes.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQuotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostQuotesMutationKey() {
  return ['Quotes', '/Quotes', 'POST'] as const
}

export function getPostQuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Quotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Quotes.post>[0]
      options?: Parameters<typeof client.Quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Quotes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Quotes.post>[0]
          options?: Parameters<typeof client.Quotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQuotesQuoteIDQueryKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}', params] as const
}

export function getQuotesQuoteIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: Parameters<ReturnType<typeof client.Quotes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIDQueryKey>
  >({
    queryKey: getQuotesQuoteIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotesQuoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Quotes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotesQuoteIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostQuotesQuoteIDMutationKey() {
  return ['Quotes', '/Quotes/{QuoteID}', 'POST'] as const
}

export function getPostQuotesQuoteIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Quotes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Quotes>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Quotes>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Quotes(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostQuotesQuoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Quotes>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Quotes>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuotesQuoteIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQuotesQuoteIDHistoryQueryKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}/History', params] as const
}

export function getQuotesQuoteIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: Parameters<ReturnType<typeof client.Quotes>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIDHistoryQueryKey>
  >({
    queryKey: getQuotesQuoteIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Quotes(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotesQuoteIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Quotes>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQuotesQuoteIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutQuotesQuoteIDHistoryMutationKey() {
  return ['Quotes', '/Quotes/{QuoteID}/History', 'PUT'] as const
}

export function getPutQuotesQuoteIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesQuoteIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Quotes(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutQuotesQuoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQuotesQuoteIDHistoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQuotesQuoteIDPdfQueryKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}/pdf', params] as const
}

export function getQuotesQuoteIDPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: Parameters<ReturnType<typeof client.Quotes>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIDPdfQueryKey>
  >({
    queryKey: getQuotesQuoteIDPdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Quotes(params)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotesQuoteIDPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIDPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Quotes>['pdf']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotesQuoteIDPdfQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getQuotesQuoteIDAttachmentsQueryKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments', params] as const
}

export function getQuotesQuoteIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: Parameters<ReturnType<typeof client.Quotes>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIDAttachmentsQueryKey>
  >({
    queryKey: getQuotesQuoteIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Quotes(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotesQuoteIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Quotes>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQuotesQuoteIDAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getQuotesQuoteIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{AttachmentID}', params, params2] as const
}

export function getQuotesQuoteIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getQuotesQuoteIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Quotes(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotesQuoteIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  params2: () => Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuotesQuoteIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getQuotesQuoteIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{FileName}', params, params2] as const
}

export function getQuotesQuoteIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getQuotesQuoteIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Quotes(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQuotesQuoteIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  params2: () => Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuotesQuoteIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutQuotesQuoteIDAttachmentsFileNameMutationKey() {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutQuotesQuoteIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesQuoteIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Quotes(params).Attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutQuotesQuoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  params2: () => Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQuotesQuoteIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostQuotesQuoteIDAttachmentsFileNameMutationKey() {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{FileName}', 'POST'] as const
}

export function getPostQuotesQuoteIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Quotes(params).Attachments(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostQuotesQuoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Quotes>[0],
  params2: () => Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuotesQuoteIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getReceiptsQueryKey(options?: Parameters<typeof client.Receipts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Receipts', '/Receipts', keyArgs] as const
}

export function getReceiptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(options?: Parameters<typeof client.Receipts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsQueryKey>
  >({
    queryKey: getReceiptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Receipts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReceiptsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutReceiptsMutationKey() {
  return ['Receipts', '/Receipts', 'PUT'] as const
}

export function getPutReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Receipts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Receipts.put>[0]
      options?: Parameters<typeof client.Receipts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Receipts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Receipts.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Receipts.put>[0]
          options?: Parameters<typeof client.Receipts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutReceiptsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getReceiptsReceiptIDQueryKey(
  params: Parameters<typeof client.Receipts>[0],
  options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Receipts', '/Receipts/{ReceiptID}', params, keyArgs] as const
}

export function getReceiptsReceiptIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsReceiptIDQueryKey>
  >({
    queryKey: getReceiptsReceiptIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Receipts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReceiptsReceiptID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsReceiptIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReceiptsReceiptIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostReceiptsReceiptIDMutationKey() {
  return ['Receipts', '/Receipts/{ReceiptID}', 'POST'] as const
}

export function getPostReceiptsReceiptIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Receipts>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Receipts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReceiptsReceiptIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Receipts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostReceiptsReceiptID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Receipts>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Receipts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReceiptsReceiptIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getReceiptsReceiptIDAttachmentsQueryKey(
  params: Parameters<typeof client.Receipts>[0],
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments', params] as const
}

export function getReceiptsReceiptIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: Parameters<ReturnType<typeof client.Receipts>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsReceiptIDAttachmentsQueryKey>
  >({
    queryKey: getReceiptsReceiptIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Receipts(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReceiptsReceiptIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsReceiptIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Receipts>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReceiptsReceiptIDAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{AttachmentID}', params, params2] as const
}

export function getReceiptsReceiptIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Receipts(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReceiptsReceiptIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  params2: () => Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReceiptsReceiptIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getReceiptsReceiptIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{FileName}', params, params2] as const
}

export function getReceiptsReceiptIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsReceiptIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getReceiptsReceiptIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Receipts(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReceiptsReceiptIDAttachmentsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  params2: () => Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsReceiptIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReceiptsReceiptIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutReceiptsReceiptIDAttachmentsFileNameMutationKey() {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{FileName}', 'PUT'] as const
}

export function getPutReceiptsReceiptIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReceiptsReceiptIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Receipts(params).Attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutReceiptsReceiptIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  params2: () => Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutReceiptsReceiptIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostReceiptsReceiptIDAttachmentsFileNameMutationKey() {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{FileName}', 'POST'] as const
}

export function getPostReceiptsReceiptIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReceiptsReceiptIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Receipts(params).Attachments(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostReceiptsReceiptIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  params2: () => Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReceiptsReceiptIDAttachmentsFileNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getReceiptsReceiptIDHistoryQueryKey(params: Parameters<typeof client.Receipts>[0]) {
  return ['Receipts', '/Receipts/{ReceiptID}/History', params] as const
}

export function getReceiptsReceiptIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: Parameters<ReturnType<typeof client.Receipts>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsReceiptIDHistoryQueryKey>
  >({
    queryKey: getReceiptsReceiptIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Receipts(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReceiptsReceiptIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsReceiptIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Receipts>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReceiptsReceiptIDHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutReceiptsReceiptIDHistoryMutationKey() {
  return ['Receipts', '/Receipts/{ReceiptID}/History', 'PUT'] as const
}

export function getPutReceiptsReceiptIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReceiptsReceiptIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Receipts(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutReceiptsReceiptIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Receipts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutReceiptsReceiptIDHistoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepeatingInvoicesQueryKey(
  options?: Parameters<typeof client.RepeatingInvoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['RepeatingInvoices', '/RepeatingInvoices', keyArgs] as const
}

export function getRepeatingInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.RepeatingInvoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>['error'], null>,
>(options?: Parameters<typeof client.RepeatingInvoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRepeatingInvoicesQueryKey>
  >({
    queryKey: getRepeatingInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.RepeatingInvoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRepeatingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.RepeatingInvoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.RepeatingInvoices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepeatingInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutRepeatingInvoicesMutationKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices', 'PUT'] as const
}

export function getPutRepeatingInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RepeatingInvoices.put>[0]
      options?: Parameters<typeof client.RepeatingInvoices.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepeatingInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RepeatingInvoices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.RepeatingInvoices.put>[0]
          options?: Parameters<typeof client.RepeatingInvoices.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRepeatingInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostRepeatingInvoicesMutationKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices', 'POST'] as const
}

export function getPostRepeatingInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RepeatingInvoices.post>[0]
      options?: Parameters<typeof client.RepeatingInvoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepeatingInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RepeatingInvoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.RepeatingInvoices.post>[0]
          options?: Parameters<typeof client.RepeatingInvoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRepeatingInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepeatingInvoicesRepeatingInvoiceIDQueryKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
) {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}', params] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDQueryKey>
  >({
    queryKey: getRepeatingInvoicesRepeatingInvoiceIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepeatingInvoicesRepeatingInvoiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepeatingInvoicesRepeatingInvoiceIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepeatingInvoicesRepeatingInvoiceIDMutationKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}', 'POST'] as const
}

export function getPostRepeatingInvoicesRepeatingInvoiceIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.RepeatingInvoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[0]
      options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepeatingInvoicesRepeatingInvoiceIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RepeatingInvoices(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepeatingInvoicesRepeatingInvoiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[0]
          options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRepeatingInvoicesRepeatingInvoiceIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments',
    params,
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey>
  >({
    queryKey: getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepeatingInvoicesRepeatingInvoiceIDAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{AttachmentID}',
    params,
    params2,
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey>
  >({
    queryKey: getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  params2: () => Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    params,
    params2,
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey>
  >({
    queryKey: getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .Attachments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  params2: () => Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationKey() {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .Attachments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  params2: () => Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationKey() {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .Attachments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  params2: () => Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
) {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}/History', params] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey>
  >({
    queryKey: getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .RepeatingInvoices(params)
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepeatingInvoicesRepeatingInvoiceIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepeatingInvoicesRepeatingInvoiceIDHistoryMutationKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}/History', 'PUT'] as const
}

export function getPutRepeatingInvoicesRepeatingInvoiceIDHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.RepeatingInvoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[0]
      options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepeatingInvoicesRepeatingInvoiceIDHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RepeatingInvoices(params).History.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepeatingInvoicesRepeatingInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.RepeatingInvoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[0]
          options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRepeatingInvoicesRepeatingInvoiceIDHistoryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getReportsTenNinetyNineQueryKey(
  options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/TenNinetyNine', keyArgs] as const
}

export function getReportsTenNinetyNineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsTenNinetyNineQueryKey>
  >({
    queryKey: getReportsTenNinetyNineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.TenNinetyNine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsTenNinetyNine<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsTenNinetyNineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsTenNinetyNineQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsAgedPayablesByContactQueryKey(
  options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/AgedPayablesByContact', keyArgs] as const
}

export function getReportsAgedPayablesByContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsAgedPayablesByContactQueryKey>
  >({
    queryKey: getReportsAgedPayablesByContactQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.AgedPayablesByContact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsAgedPayablesByContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsAgedPayablesByContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportsAgedPayablesByContactQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getReportsAgedReceivablesByContactQueryKey(
  options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/AgedReceivablesByContact', keyArgs] as const
}

export function getReportsAgedReceivablesByContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsAgedReceivablesByContactQueryKey>
  >({
    queryKey: getReportsAgedReceivablesByContactQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.AgedReceivablesByContact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsAgedReceivablesByContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsAgedReceivablesByContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportsAgedReceivablesByContactQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getReportsBalanceSheetQueryKey(
  options?: Parameters<typeof client.Reports.BalanceSheet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BalanceSheet', keyArgs] as const
}

export function getReportsBalanceSheetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.BalanceSheet.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsBalanceSheetQueryKey>
  >({
    queryKey: getReportsBalanceSheetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.BalanceSheet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsBalanceSheetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.BalanceSheet.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsBalanceSheetQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsBankSummaryQueryKey(
  options?: Parameters<typeof client.Reports.BankSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BankSummary', keyArgs] as const
}

export function getReportsBankSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.BankSummary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsBankSummaryQueryKey>
  >({
    queryKey: getReportsBankSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.BankSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsBankSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsBankSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.BankSummary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsBankSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsReportIDQueryKey(params: Parameters<typeof client.Reports>[0]) {
  return ['Reports', '/Reports/{ReportID}', params] as const
}

export function getReportsReportIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Reports>[0],
  options?: Parameters<ReturnType<typeof client.Reports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIDQueryKey>
  >({
    queryKey: getReportsReportIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsReportID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Reports>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Reports>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsReportIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getReportsBudgetSummaryQueryKey(
  options?: Parameters<typeof client.Reports.BudgetSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BudgetSummary', keyArgs] as const
}

export function getReportsBudgetSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.BudgetSummary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsBudgetSummaryQueryKey>
  >({
    queryKey: getReportsBudgetSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.BudgetSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsBudgetSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsBudgetSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.BudgetSummary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsBudgetSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsExecutiveSummaryQueryKey(
  options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/ExecutiveSummary', keyArgs] as const
}

export function getReportsExecutiveSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsExecutiveSummaryQueryKey>
  >({
    queryKey: getReportsExecutiveSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.ExecutiveSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsExecutiveSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsExecutiveSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsExecutiveSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsQueryKey() {
  return ['Reports', '/Reports'] as const
}

export function getReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsQueryKey>
  >({
    queryKey: getReportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReports<
  TData = Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsProfitAndLossQueryKey(
  options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/ProfitAndLoss', keyArgs] as const
}

export function getReportsProfitAndLossQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsProfitAndLossQueryKey>
  >({
    queryKey: getReportsProfitAndLossQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.ProfitAndLoss.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsProfitAndLossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsProfitAndLossQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsTrialBalanceQueryKey(
  options?: Parameters<typeof client.Reports.TrialBalance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/TrialBalance', keyArgs] as const
}

export function getReportsTrialBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>['error'], null>,
>(options?: Parameters<typeof client.Reports.TrialBalance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsTrialBalanceQueryKey>
  >({
    queryKey: getReportsTrialBalanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reports.TrialBalance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportsTrialBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsTrialBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.TrialBalance.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsTrialBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSetupMutationKey() {
  return ['Setup', '/Setup', 'POST'] as const
}

export function getPostSetupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Setup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Setup.post>[0]
      options?: Parameters<typeof client.Setup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Setup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.Setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Setup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Setup.post>[0]
          options?: Parameters<typeof client.Setup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTaxRatesQueryKey(options?: Parameters<typeof client.TaxRates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['TaxRates', '/TaxRates', keyArgs] as const
}

export function getTaxRatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(options?: Parameters<typeof client.TaxRates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaxRatesQueryKey>
  >({
    queryKey: getTaxRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.TaxRates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTaxRates<
  TData = Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TaxRates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTaxRatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutTaxRatesMutationKey() {
  return ['TaxRates', '/TaxRates', 'PUT'] as const
}

export function getPutTaxRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TaxRates.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TaxRates.put>[0]
      options?: Parameters<typeof client.TaxRates.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTaxRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TaxRates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.TaxRates.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.TaxRates.put>[0]
          options?: Parameters<typeof client.TaxRates.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTaxRatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTaxRatesMutationKey() {
  return ['TaxRates', '/TaxRates', 'POST'] as const
}

export function getPostTaxRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TaxRates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TaxRates.post>[0]
      options?: Parameters<typeof client.TaxRates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TaxRates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.TaxRates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.TaxRates.post>[0]
          options?: Parameters<typeof client.TaxRates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTaxRatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTaxRatesTaxTypeQueryKey(params: Parameters<typeof client.TaxRates>[0]) {
  return ['TaxRates', '/TaxRates/{TaxType}', params] as const
}

export function getTaxRatesTaxTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.TaxRates>[0],
  options?: Parameters<ReturnType<typeof client.TaxRates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxRatesTaxTypeQueryKey>
  >({
    queryKey: getTaxRatesTaxTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .TaxRates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTaxRatesTaxType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.TaxRates>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRatesTaxTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.TaxRates>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTaxRatesTaxTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTrackingCategoriesQueryKey(
  options?: Parameters<typeof client.TrackingCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['TrackingCategories', '/TrackingCategories', keyArgs] as const
}

export function getTrackingCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.get>>['error'], null>,
>(options?: Parameters<typeof client.TrackingCategories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingCategoriesQueryKey>
  >({
    queryKey: getTrackingCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.TrackingCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TrackingCategories.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutTrackingCategoriesMutationKey() {
  return ['TrackingCategories', '/TrackingCategories', 'PUT'] as const
}

export function getPutTrackingCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TrackingCategories.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TrackingCategories.put>[0]
      options?: Parameters<typeof client.TrackingCategories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTrackingCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TrackingCategories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.TrackingCategories.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.TrackingCategories.put>[0]
          options?: Parameters<typeof client.TrackingCategories.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTrackingCategoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTrackingCategoriesTrackingCategoryIDQueryKey(
  params: Parameters<typeof client.TrackingCategories>[0],
) {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}', params] as const
}

export function getTrackingCategoriesTrackingCategoryIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: Parameters<ReturnType<typeof client.TrackingCategories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingCategoriesTrackingCategoryIDQueryKey>
  >({
    queryKey: getTrackingCategoriesTrackingCategoryIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .TrackingCategories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTrackingCategoriesTrackingCategoryID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.TrackingCategories>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingCategoriesTrackingCategoryIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.TrackingCategories>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTrackingCategoriesTrackingCategoryIDQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostTrackingCategoriesTrackingCategoryIDMutationKey() {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}', 'POST'] as const
}

export function getPostTrackingCategoriesTrackingCategoryIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.TrackingCategories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingCategoriesTrackingCategoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TrackingCategories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.TrackingCategories>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTrackingCategoriesTrackingCategoryIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteTrackingCategoriesTrackingCategoryIDMutationKey() {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}', 'DELETE'] as const
}

export function getDeleteTrackingCategoriesTrackingCategoryIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.TrackingCategories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTrackingCategoriesTrackingCategoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TrackingCategories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.TrackingCategories>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTrackingCategoriesTrackingCategoryIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutTrackingCategoriesTrackingCategoryIDOptionsMutationKey() {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}/Options', 'PUT'] as const
}

export function getPutTrackingCategoriesTrackingCategoryIDOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.TrackingCategories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[0]
      options?: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTrackingCategoriesTrackingCategoryIDOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TrackingCategories(params).Options.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutTrackingCategoriesTrackingCategoryIDOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.TrackingCategories>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[0]
          options?: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTrackingCategoriesTrackingCategoryIDOptionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationKey() {
  return [
    'TrackingCategories',
    '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
    'POST',
  ] as const
}

export function getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  params2: Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .TrackingCategories(params)
        .Options(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.TrackingCategories>[0],
  params2: () => Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationKey() {
  return [
    'TrackingCategories',
    '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
    'DELETE',
  ] as const
}

export function getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  params2: Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .TrackingCategories(params)
        .Options(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.TrackingCategories>[0],
  params2: () => Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersQueryKey(options?: Parameters<typeof client.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(options?: Parameters<typeof client.Users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsers<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersUserIDQueryKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{UserID}', params] as const
}

export function getUsersUserIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIDQueryKey>
  >({
    queryKey: getUsersUserIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
