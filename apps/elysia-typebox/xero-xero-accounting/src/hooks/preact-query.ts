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

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAccountsAccountID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsAccountIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAccountID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAccountIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostAccountsAccountID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAccountsAccountID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAccountsAccountIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useAccountsAccountIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useAccountsAccountIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutAccountsAccountIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIDAttachmentsFileNameMutationOptions<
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

export function usePostAccountsAccountIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIDAttachmentsFileNameMutationOptions<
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

export function useBatchPayments<
  TData = Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BatchPayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBatchPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBatchPayments<
  TData = Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BatchPayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBatchPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBatchPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useBatchPaymentsBatchPaymentID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBatchPaymentsBatchPaymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBatchPaymentsBatchPaymentID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBatchPaymentsBatchPaymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostBatchPaymentsBatchPaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchPaymentsBatchPaymentIDMutationOptions<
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

export function useBatchPaymentsBatchPaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBatchPaymentsBatchPaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBatchPaymentsBatchPaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBatchPaymentsBatchPaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutBatchPaymentsBatchPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBatchPaymentsBatchPaymentIDHistoryMutationOptions<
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

export function useBankTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBankTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBankTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBankTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBankTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useBankTransactionsBankTransactionID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBankTransactionsBankTransactionIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransactionsBankTransactionID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBankTransactionsBankTransactionIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostBankTransactionsBankTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankTransactionsBankTransactionIDMutationOptions<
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

export function useBankTransactionsBankTransactionIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBankTransactionsBankTransactionIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransactionsBankTransactionIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBankTransactionsBankTransactionIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useBankTransactionsBankTransactionIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransactionsBankTransactionIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useBankTransactionsBankTransactionIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBankTransactionsBankTransactionIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransactionsBankTransactionIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBankTransactionsBankTransactionIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutBankTransactionsBankTransactionIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBankTransactionsBankTransactionIDAttachmentsFileNameMutationOptions<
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

export function usePostBankTransactionsBankTransactionIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBankTransactionsBankTransactionIDAttachmentsFileNameMutationOptions<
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

export function useBankTransactionsBankTransactionIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBankTransactionsBankTransactionIDHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransactionsBankTransactionIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBankTransactionsBankTransactionIDHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutBankTransactionsBankTransactionIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBankTransactionsBankTransactionIDHistoryMutationOptions<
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

export function useBankTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBankTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBankTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBankTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBankTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBankTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useBankTransfersBankTransferID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBankTransfersBankTransferIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransfersBankTransferID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBankTransfersBankTransferIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostBankTransfersBankTransferID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankTransfersBankTransferIDMutationOptions<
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

export function useBankTransfersBankTransferIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBankTransfersBankTransferIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransfersBankTransferIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBankTransfersBankTransferIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useBankTransfersBankTransferIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransfersBankTransferIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useBankTransfersBankTransferIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBankTransfersBankTransferIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransfersBankTransferIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBankTransfersBankTransferIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutBankTransfersBankTransferIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBankTransfersBankTransferIDAttachmentsFileNameMutationOptions<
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

export function usePostBankTransfersBankTransferIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankTransfersBankTransferIDAttachmentsFileNameMutationOptions<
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

export function useBankTransfersBankTransferIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBankTransfersBankTransferIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankTransfersBankTransferIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBankTransfersBankTransferIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutBankTransfersBankTransferIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBankTransfersBankTransferIDHistoryMutationOptions<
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

export function useBrandingThemes<
  TData = Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BrandingThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrandingThemesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrandingThemes<
  TData = Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BrandingThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrandingThemesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useBrandingThemesBrandingThemeID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrandingThemesBrandingThemeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrandingThemesBrandingThemeID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrandingThemesBrandingThemeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useBrandingThemesBrandingThemeIDPaymentServices<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrandingThemesBrandingThemeIDPaymentServicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrandingThemesBrandingThemeIDPaymentServices<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrandingThemesBrandingThemeIDPaymentServicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostBrandingThemesBrandingThemeIDPaymentServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBrandingThemesBrandingThemeIDPaymentServicesMutationOptions<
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

export function useBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBudgetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBudgetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useBudgetsBudgetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Budgets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBudgetsBudgetIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBudgetsBudgetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Budgets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBudgetsBudgetIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useContactsContactNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useContactsContactID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsContactIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsContactID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsContactIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostContactsContactID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useContactsContactIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useContactsContactIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getContactsContactIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getContactsContactIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useContactsContactIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getContactsContactIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getContactsContactIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutContactsContactIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactsContactIDAttachmentsFileNameMutationOptions<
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

export function usePostContactsContactIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIDAttachmentsFileNameMutationOptions<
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

export function useContactsContactIDCISSettings<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIDCISSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIDCISSettings<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIDCISSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useContactsContactIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutContactsContactIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactsContactIDHistoryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useContactGroups<
  TData = Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ContactGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactGroups<
  TData = Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ContactGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutContactGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useContactGroupsContactGroupID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactGroupsContactGroupIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactGroupsContactGroupID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactGroupsContactGroupIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostContactGroupsContactGroupID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactGroupsContactGroupIDMutationOptions<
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

export function usePutContactGroupsContactGroupIDContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactGroupsContactGroupIDContactsMutationOptions<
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

export function useDeleteContactGroupsContactGroupIDContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactGroupsContactGroupIDContactsMutationOptions<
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

export function useDeleteContactGroupsContactGroupIDContactsContactID<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactGroupsContactGroupIDContactsContactIDMutationOptions<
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

export function useCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CreditNotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CreditNotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreditNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCreditNotesCreditNoteID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCreditNotesCreditNoteIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCreditNotesCreditNoteID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCreditNotesCreditNoteIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostCreditNotesCreditNoteID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesCreditNoteIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useCreditNotesCreditNoteIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCreditNotesCreditNoteIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCreditNotesCreditNoteIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCreditNotesCreditNoteIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useCreditNotesCreditNoteIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCreditNotesCreditNoteIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useCreditNotesCreditNoteIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCreditNotesCreditNoteIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCreditNotesCreditNoteIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCreditNotesCreditNoteIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutCreditNotesCreditNoteIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreditNotesCreditNoteIDAttachmentsFileNameMutationOptions<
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

export function usePostCreditNotesCreditNoteIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesCreditNoteIDAttachmentsFileNameMutationOptions<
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

export function useCreditNotesCreditNoteIDPdf<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCreditNotesCreditNoteIDPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCreditNotesCreditNoteIDPdf<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCreditNotesCreditNoteIDPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutCreditNotesCreditNoteIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreditNotesCreditNoteIDAllocationsMutationOptions<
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

export function useDeleteCreditNotesCreditNoteIDAllocationsAllocationID<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDMutationOptions<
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

export function useCreditNotesCreditNoteIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCreditNotesCreditNoteIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCreditNotesCreditNoteIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCreditNotesCreditNoteIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutCreditNotesCreditNoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreditNotesCreditNoteIDHistoryMutationOptions<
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

export function useCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCurrenciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useExpenseClaims<
  TData = Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExpenseClaimsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ExpenseClaims.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExpenseClaimsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExpenseClaims<
  TData = Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExpenseClaimsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ExpenseClaims.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExpenseClaimsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutExpenseClaims<
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExpenseClaimsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useExpenseClaimsExpenseClaimID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExpenseClaimsExpenseClaimIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExpenseClaimsExpenseClaimID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExpenseClaimsExpenseClaimIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostExpenseClaimsExpenseClaimID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExpenseClaimsExpenseClaimIDMutationOptions<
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

export function useExpenseClaimsExpenseClaimIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExpenseClaimsExpenseClaimIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExpenseClaimsExpenseClaimIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExpenseClaimsExpenseClaimIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutExpenseClaimsExpenseClaimIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExpenseClaimsExpenseClaimIDHistoryMutationOptions<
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

export function useInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useInvoicesInvoiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoicesInvoiceIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoicesInvoiceIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostInvoicesInvoiceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesInvoiceIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useInvoicesInvoiceIDPdf<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInvoicesInvoiceIDPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceIDPdf<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInvoicesInvoiceIDPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useInvoicesInvoiceIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInvoicesInvoiceIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInvoicesInvoiceIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useInvoicesInvoiceIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInvoicesInvoiceIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInvoicesInvoiceIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useInvoicesInvoiceIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInvoicesInvoiceIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInvoicesInvoiceIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutInvoicesInvoiceIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvoicesInvoiceIDAttachmentsFileNameMutationOptions<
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

export function usePostInvoicesInvoiceIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesInvoiceIDAttachmentsFileNameMutationOptions<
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

export function useInvoicesInvoiceIDOnlineInvoice<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInvoicesInvoiceIDOnlineInvoiceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceIDOnlineInvoice<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInvoicesInvoiceIDOnlineInvoiceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostInvoicesInvoiceIDEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesInvoiceIDEmailMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useInvoicesInvoiceIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInvoicesInvoiceIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoicesInvoiceIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInvoicesInvoiceIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutInvoicesInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvoicesInvoiceIDHistoryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useInvoiceRemindersSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoiceRemindersSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoiceRemindersSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoiceRemindersSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useItems<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItems<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useItemsItemID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsItemIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsItemID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsItemIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemsItemIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useItemsItemIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsItemIDHistoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsItemIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsItemIDHistoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutItemsItemIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItemsItemIDHistoryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useJournals<
  TData = Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Journals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJournals<
  TData = Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Journals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useJournalsJournalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJournalsJournalIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJournalsJournalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJournalsJournalIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useJournalsJournalNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJournalsJournalNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJournalsJournalNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJournalsJournalNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLinkedTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LinkedTransactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinkedTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LinkedTransactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLinkedTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLinkedTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LinkedTransactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinkedTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LinkedTransactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLinkedTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutLinkedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinkedTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLinkedTransactionsLinkedTransactionID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLinkedTransactionsLinkedTransactionIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLinkedTransactionsLinkedTransactionID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLinkedTransactionsLinkedTransactionIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinkedTransactionsLinkedTransactionIDMutationOptions<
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

export function useDeleteLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLinkedTransactionsLinkedTransactionIDMutationOptions<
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

export function useManualJournals<
  TData = Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ManualJournals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getManualJournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseManualJournals<
  TData = Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getManualJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ManualJournals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getManualJournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutManualJournalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManualJournalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useManualJournalsManualJournalID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getManualJournalsManualJournalIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseManualJournalsManualJournalID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getManualJournalsManualJournalIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostManualJournalsManualJournalID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManualJournalsManualJournalIDMutationOptions<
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

export function useManualJournalsManualJournalIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getManualJournalsManualJournalIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseManualJournalsManualJournalIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getManualJournalsManualJournalIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useManualJournalsManualJournalIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseManualJournalsManualJournalIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useManualJournalsManualJournalIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getManualJournalsManualJournalIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseManualJournalsManualJournalIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getManualJournalsManualJournalIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutManualJournalsManualJournalIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutManualJournalsManualJournalIDAttachmentsFileNameMutationOptions<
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

export function usePostManualJournalsManualJournalIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManualJournalsManualJournalIDAttachmentsFileNameMutationOptions<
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

export function useManualJournalsManualJournalIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getManualJournalsManualJournalIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseManualJournalsManualJournalIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getManualJournalsManualJournalIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutManualJournalsManualJournalIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutManualJournalsManualJournalIDHistoryMutationOptions<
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

export function useOrganisation<
  TData = Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Organisation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganisationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganisation<
  TData = Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Organisation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganisationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOrganisationActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.Actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganisationActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganisationActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.Actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganisationActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOrganisationOrganisationIDCISSettings<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationOrganisationIDCISSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationOrganisationIDCISSettings<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationOrganisationIDCISSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useOverpayments<
  TData = Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOverpaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Overpayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOverpaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOverpayments<
  TData = Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOverpaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Overpayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOverpaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOverpaymentsOverpaymentID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOverpaymentsOverpaymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOverpaymentsOverpaymentID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOverpaymentsOverpaymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutOverpaymentsOverpaymentIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOverpaymentsOverpaymentIDAllocationsMutationOptions<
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

export function useDeleteOverpaymentsOverpaymentIDAllocationsAllocationID<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDMutationOptions<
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

export function useOverpaymentsOverpaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOverpaymentsOverpaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOverpaymentsOverpaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOverpaymentsOverpaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutOverpaymentsOverpaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOverpaymentsOverpaymentIDHistoryMutationOptions<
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

export function usePayments<
  TData = Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayments<
  TData = Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePaymentsPaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentsPaymentIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentsPaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentsPaymentIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostPaymentsPaymentID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentsPaymentIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePaymentsPaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentsPaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentsPaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentsPaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutPaymentsPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPaymentsPaymentIDHistoryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePaymentServices<
  TData = Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PaymentServices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentServices<
  TData = Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PaymentServices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutPaymentServices<
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPaymentServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePrepayments<
  TData = Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Prepayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrepaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrepayments<
  TData = Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Prepayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrepaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePrepaymentsPrepaymentID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrepaymentsPrepaymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrepaymentsPrepaymentID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrepaymentsPrepaymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutPrepaymentsPrepaymentIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPrepaymentsPrepaymentIDAllocationsMutationOptions<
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

export function useDeletePrepaymentsPrepaymentIDAllocationsAllocationID<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDMutationOptions<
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

export function usePrepaymentsPrepaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrepaymentsPrepaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrepaymentsPrepaymentIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrepaymentsPrepaymentIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutPrepaymentsPrepaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPrepaymentsPrepaymentIDHistoryMutationOptions<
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

export function usePurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PurchaseOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPurchaseOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PurchaseOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPurchaseOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePurchaseOrdersPurchaseOrderIDPdf<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderIDPdf<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePurchaseOrdersPurchaseOrderID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostPurchaseOrdersPurchaseOrderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPurchaseOrdersPurchaseOrderIDMutationOptions<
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

export function usePurchaseOrdersPurchaseOrderNumber<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderNumber<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePurchaseOrdersPurchaseOrderIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutPurchaseOrdersPurchaseOrderIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPurchaseOrdersPurchaseOrderIDHistoryMutationOptions<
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

export function usePurchaseOrdersPurchaseOrderIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePurchaseOrdersPurchaseOrderIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseOrdersPurchaseOrderIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationOptions<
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

export function usePostPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameMutationOptions<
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

export function useQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useQuotesQuoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesQuoteIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesQuoteIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostQuotesQuoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useQuotesQuoteIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuotesQuoteIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutQuotesQuoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuotesQuoteIDHistoryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useQuotesQuoteIDPdf<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesQuoteIDPdfQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIDPdf<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesQuoteIDPdfQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useQuotesQuoteIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuotesQuoteIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useQuotesQuoteIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getQuotesQuoteIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useQuotesQuoteIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getQuotesQuoteIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutQuotesQuoteIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuotesQuoteIDAttachmentsFileNameMutationOptions<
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

export function usePostQuotesQuoteIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIDAttachmentsFileNameMutationOptions<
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

export function useReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useReceiptsReceiptID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReceiptsReceiptIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReceiptsReceiptID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReceiptsReceiptIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostReceiptsReceiptID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReceiptsReceiptIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useReceiptsReceiptIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReceiptsReceiptIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReceiptsReceiptIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReceiptsReceiptIDAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useReceiptsReceiptIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReceiptsReceiptIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReceiptsReceiptIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReceiptsReceiptIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useReceiptsReceiptIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReceiptsReceiptIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReceiptsReceiptIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReceiptsReceiptIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutReceiptsReceiptIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReceiptsReceiptIDAttachmentsFileNameMutationOptions<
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

export function usePostReceiptsReceiptIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReceiptsReceiptIDAttachmentsFileNameMutationOptions<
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

export function useReceiptsReceiptIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReceiptsReceiptIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReceiptsReceiptIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReceiptsReceiptIDHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutReceiptsReceiptIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReceiptsReceiptIDHistoryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRepeatingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.RepeatingInvoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.RepeatingInvoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepeatingInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepeatingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.RepeatingInvoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRepeatingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.RepeatingInvoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepeatingInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRepeatingInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepeatingInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRepeatingInvoicesRepeatingInvoiceID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepeatingInvoicesRepeatingInvoiceID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostRepeatingInvoicesRepeatingInvoiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepeatingInvoicesRepeatingInvoiceIDMutationOptions<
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

export function useRepeatingInvoicesRepeatingInvoiceIDAttachments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepeatingInvoicesRepeatingInvoiceIDAttachments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationOptions<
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

export function usePostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameMutationOptions<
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

export function useRepeatingInvoicesRepeatingInvoiceIDHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepeatingInvoicesRepeatingInvoiceIDHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutRepeatingInvoicesRepeatingInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRepeatingInvoicesRepeatingInvoiceIDHistoryMutationOptions<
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

export function useReportsTenNinetyNine<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsTenNinetyNineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsTenNinetyNine<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsTenNinetyNineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsAgedPayablesByContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportsAgedPayablesByContactQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsAgedPayablesByContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportsAgedPayablesByContactQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useReportsAgedReceivablesByContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportsAgedReceivablesByContactQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsAgedReceivablesByContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportsAgedReceivablesByContactQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useReportsBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsBalanceSheetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsBalanceSheetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsBankSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsBankSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsBankSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsBankSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsReportID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsReportIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsReportID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsReportIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsBudgetSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsBudgetSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsBudgetSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsBudgetSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsExecutiveSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsExecutiveSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsExecutiveSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsExecutiveSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReports<
  TData = Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReports<
  TData = Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsProfitAndLossQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsProfitAndLossQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReportsTrialBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsTrialBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsTrialBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsTrialBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.Setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSetupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTaxRates<
  TData = Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TaxRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxRates<
  TData = Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TaxRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTaxRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaxRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTaxRatesTaxType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.TaxRates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxRatesTaxTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxRatesTaxType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.TaxRates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxRatesTaxTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TrackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TrackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTrackingCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTrackingCategoriesTrackingCategoryID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrackingCategoriesTrackingCategoryIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrackingCategoriesTrackingCategoryID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrackingCategoriesTrackingCategoryIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrackingCategoriesTrackingCategoryIDMutationOptions<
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

export function useDeleteTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTrackingCategoriesTrackingCategoryIDMutationOptions<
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

export function usePutTrackingCategoriesTrackingCategoryIDOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTrackingCategoriesTrackingCategoryIDOptionsMutationOptions<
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

export function usePostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationOptions<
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

export function useDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDMutationOptions<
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

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
