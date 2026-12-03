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

export function getAccountsQueryOptions(options?: Parameters<typeof client.Accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Accounts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Accounts.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Accounts.put>[0]
            options?: Parameters<typeof client.Accounts.put>[1]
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

export function getAccountsAccountIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
) {
  return ['Accounts', '/Accounts/{AccountID}', toValue(params)] as const
}

export function getAccountsAccountIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.Accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountsAccountIDMutationKey() {
  return ['Accounts', '/Accounts/{AccountID}', 'POST'] as const
}

export function getPostAccountsAccountIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>) {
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
      const { data, error } = await client.Accounts(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>) {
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
      const { data, error } = await client.Accounts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments', toValue(params)] as const
}

export function getAccountsAccountIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.Accounts>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Accounts(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Accounts(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
) {
  return [
    'Accounts',
    '/Accounts/{AccountID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIDAttachmentsAttachmentIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Accounts(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsAccountIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Accounts(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
) {
  return [
    'Accounts',
    '/Accounts/{AccountID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIDAttachmentsFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Accounts(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIDAttachmentsFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Accounts(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Accounts(toValue(params))
        .Attachments(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Accounts(toValue(params))
        .Attachments(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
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

export function getBatchPaymentsQueryOptions(
  options?: Parameters<typeof client.BatchPayments.get>[0],
) {
  return {
    queryKey: getBatchPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BatchPayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBatchPayments<
  TData = Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
          ReturnType<typeof getBatchPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BatchPayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBatchPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BatchPayments.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BatchPayments.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BatchPayments.put>[0]
            options?: Parameters<typeof client.BatchPayments.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BatchPayments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BatchPayments.post>[0]
            options?: Parameters<typeof client.BatchPayments.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
) {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}', toValue(params)] as const
}

export function getBatchPaymentsBatchPaymentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
  options?: Parameters<ReturnType<typeof client.BatchPayments>['get']>[0],
) {
  return {
    queryKey: computed(() => getBatchPaymentsBatchPaymentIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BatchPayments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBatchPaymentsBatchPaymentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBatchPaymentsBatchPaymentIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BatchPayments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>) {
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
      const { data, error } = await client.BatchPayments(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
) {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}/History', toValue(params)] as const
}

export function getBatchPaymentsBatchPaymentIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
  options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getBatchPaymentsBatchPaymentIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BatchPayments(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBatchPaymentsBatchPaymentIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBatchPaymentsBatchPaymentIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BatchPayments(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>) {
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
      const { data, error } = await client.BatchPayments(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.BatchPayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBankTransactionsQueryOptions(
  options?: Parameters<typeof client.BankTransactions.get>[0],
) {
  return {
    queryKey: getBankTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BankTransactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
          ReturnType<typeof getBankTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBankTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BankTransactions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BankTransactions.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BankTransactions.put>[0]
            options?: Parameters<typeof client.BankTransactions.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.BankTransactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.BankTransactions.post>[0]
            options?: Parameters<typeof client.BankTransactions.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBankTransactionsBankTransactionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getBankTransactionsBankTransactionIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransactionsBankTransactionIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBankTransactionsBankTransactionIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>) {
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
      const { data, error } = await client.BankTransactions(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
) {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments',
    toValue(params),
  ] as const
}

export function getBankTransactionsBankTransactionIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getBankTransactionsBankTransactionIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransactions(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBankTransactionsBankTransactionIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransactions(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
) {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransactions(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBankTransactionsBankTransactionIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransactions(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
) {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBankTransactionsBankTransactionIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransactions(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBankTransactionsBankTransactionIDAttachmentsFileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransactions(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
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
        .BankTransactions(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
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
        .BankTransactions(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
) {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/History',
    toValue(params),
  ] as const
}

export function getBankTransactionsBankTransactionIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getBankTransactionsBankTransactionIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransactions(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransactionsBankTransactionIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBankTransactionsBankTransactionIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransactions(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>) {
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
      const { data, error } = await client
        .BankTransactions(toValue(params))
        .History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBankTransfersQueryOptions(
  options?: Parameters<typeof client.BankTransfers.get>[0],
) {
  return {
    queryKey: getBankTransfersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BankTransfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
          ReturnType<typeof getBankTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BankTransfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBankTransfersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BankTransfers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BankTransfers.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BankTransfers.put>[0]
            options?: Parameters<typeof client.BankTransfers.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BankTransfers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BankTransfers.post>[0]
            options?: Parameters<typeof client.BankTransfers.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}', toValue(params)] as const
}

export function getBankTransfersBankTransferIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransfers>['get']>[0],
) {
  return {
    queryKey: computed(() => getBankTransfersBankTransferIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransfers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransfersBankTransferIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBankTransfersBankTransferIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransfers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>) {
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
      const { data, error } = await client.BankTransfers(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/Attachments', toValue(params)] as const
}

export function getBankTransfersBankTransferIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getBankTransfersBankTransferIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransfers(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransfersBankTransferIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBankTransfersBankTransferIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransfers(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
) {
  return [
    'BankTransfers',
    '/BankTransfers/{BankTransferID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransfers(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBankTransfersBankTransferIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransfers(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBankTransfersBankTransferIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
) {
  return [
    'BankTransfers',
    '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBankTransfersBankTransferIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBankTransfersBankTransferIDAttachmentsFileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransfers(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransfersBankTransferIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBankTransfersBankTransferIDAttachmentsFileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransfers(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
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
        .BankTransfers(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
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
        .BankTransfers(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/History', toValue(params)] as const
}

export function getBankTransfersBankTransferIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getBankTransfersBankTransferIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BankTransfers(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankTransfersBankTransferIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBankTransfersBankTransferIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BankTransfers(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>) {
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
      const { data, error } = await client.BankTransfers(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.BankTransfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBrandingThemesQueryOptions(
  options?: Parameters<typeof client.BrandingThemes.get>[0],
) {
  return {
    queryKey: getBrandingThemesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BrandingThemes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrandingThemes<
  TData = Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
          ReturnType<typeof getBrandingThemesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BrandingThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrandingThemesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BrandingThemes.get({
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

export function getBrandingThemesBrandingThemeIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
) {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}', toValue(params)] as const
}

export function getBrandingThemesBrandingThemeIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
  options?: Parameters<ReturnType<typeof client.BrandingThemes>['get']>[0],
) {
  return {
    queryKey: computed(() => getBrandingThemesBrandingThemeIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BrandingThemes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrandingThemesBrandingThemeIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrandingThemesBrandingThemeIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BrandingThemes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBrandingThemesBrandingThemeIDPaymentServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
) {
  return [
    'BrandingThemes',
    '/BrandingThemes/{BrandingThemeID}/PaymentServices',
    toValue(params),
  ] as const
}

export function getBrandingThemesBrandingThemeIDPaymentServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
  options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrandingThemesBrandingThemeIDPaymentServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BrandingThemes(toValue(params))
        .PaymentServices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrandingThemesBrandingThemeIDPaymentServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrandingThemesBrandingThemeIDPaymentServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BrandingThemes(toValue(params))
          .PaymentServices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>) {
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
        .BrandingThemes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.BrandingThemes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>
            >,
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
        { mutationFn?: unknown }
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

export function getBudgetsQueryOptions(options?: Parameters<typeof client.Budgets.get>[0]) {
  return {
    queryKey: getBudgetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Budgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
          ReturnType<typeof getBudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBudgetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Budgets.get({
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

export function getBudgetsBudgetIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Budgets', '/Budgets/{BudgetID}', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Budgets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Budgets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsQueryKey(options?: Parameters<typeof client.Contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Contacts', '/Contacts', keyArgs] as const
}

export function getContactsQueryOptions(options?: Parameters<typeof client.Contacts.get>[0]) {
  return {
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Contacts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Contacts.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Contacts.put>[0]
            options?: Parameters<typeof client.Contacts.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Contacts.post>[0]
            options?: Parameters<typeof client.Contacts.post>[1]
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

export function getContactsContactNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
) {
  return ['Contacts', '/Contacts/{ContactNumber}', toValue(params)] as const
}

export function getContactsContactNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsContactNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsContactIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
) {
  return ['Contacts', '/Contacts/{ContactID}', toValue(params)] as const
}

export function getContactsContactIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsContactID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostContactsContactIDMutationKey() {
  return ['Contacts', '/Contacts/{ContactID}', 'POST'] as const
}

export function getPostContactsContactIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>) {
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
      const { data, error } = await client.Contacts(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments', toValue(params)] as const
}

export function getContactsContactIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.Contacts>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsContactIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
) {
  return [
    'Contacts',
    '/Contacts/{ContactID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContactsContactIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIDAttachmentsAttachmentIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContactsContactIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsContactIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
) {
  return [
    'Contacts',
    '/Contacts/{ContactID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContactsContactIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIDAttachmentsFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIDAttachmentsFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Contacts(toValue(params))
        .Attachments(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Contacts(toValue(params))
        .Attachments(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
) {
  return ['Contacts', '/Contacts/{ContactID}/CISSettings', toValue(params)] as const
}

export function getContactsContactIDCISSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.Contacts>['CISSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIDCISSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .CISSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIDCISSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIDCISSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .CISSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsContactIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
) {
  return ['Contacts', '/Contacts/{ContactID}/History', toValue(params)] as const
}

export function getContactsContactIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.Contacts>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Contacts(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Contacts(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>) {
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
      const { data, error } = await client.Contacts(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getContactGroupsQueryOptions(
  options?: Parameters<typeof client.ContactGroups.get>[0],
) {
  return {
    queryKey: getContactGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ContactGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactGroups<
  TData = Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
          ReturnType<typeof getContactGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ContactGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ContactGroups.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ContactGroups.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ContactGroups.put>[0]
            options?: Parameters<typeof client.ContactGroups.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
) {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}', toValue(params)] as const
}

export function getContactGroupsContactGroupIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.ContactGroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactGroupsContactGroupIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ContactGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactGroupsContactGroupIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactGroupsContactGroupIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ContactGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>) {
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
      const { data, error } = await client.ContactGroups(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>) {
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
      const { data, error } = await client
        .ContactGroups(toValue(params))
        .Contacts.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>) {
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
      const { data, error } = await client
        .ContactGroups(toValue(params))
        .Contacts.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ContactGroups>['Contacts']>[0]>,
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
        .ContactGroups(toValue(params))
        .Contacts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ContactGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ContactGroups>['Contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCreditNotesQueryOptions(options?: Parameters<typeof client.CreditNotes.get>[0]) {
  return {
    queryKey: getCreditNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.CreditNotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
          ReturnType<typeof getCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CreditNotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCreditNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.CreditNotes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreditNotes.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreditNotes.put>[0]
            options?: Parameters<typeof client.CreditNotes.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreditNotes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreditNotes.post>[0]
            options?: Parameters<typeof client.CreditNotes.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}', toValue(params), keyArgs] as const
}

export function getCreditNotesCreditNoteIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreditNotesCreditNoteIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesCreditNoteIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCreditNotesCreditNoteIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .CreditNotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>) {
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
      const { data, error } = await client.CreditNotes(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments', toValue(params)] as const
}

export function getCreditNotesCreditNoteIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getCreditNotesCreditNoteIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCreditNotesCreditNoteIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .CreditNotes(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
) {
  return [
    'CreditNotes',
    '/CreditNotes/{CreditNoteID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCreditNotesCreditNoteIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .CreditNotes(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
) {
  return [
    'CreditNotes',
    '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCreditNotesCreditNoteIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCreditNotesCreditNoteIDAttachmentsFileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .CreditNotes(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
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
        .CreditNotes(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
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
        .CreditNotes(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/pdf', toValue(params)] as const
}

export function getCreditNotesCreditNoteIDPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: Parameters<ReturnType<typeof client.CreditNotes>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getCreditNotesCreditNoteIDPdfQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesCreditNoteIDPdfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCreditNotesCreditNoteIDPdfQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .CreditNotes(toValue(params))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>) {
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
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .Allocations.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Allocations']>[0]>,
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
        .CreditNotes(toValue(params))
        .Allocations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CreditNotes>['Allocations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/History', toValue(params)] as const
}

export function getCreditNotesCreditNoteIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getCreditNotesCreditNoteIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .CreditNotes(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesCreditNoteIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCreditNotesCreditNoteIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .CreditNotes(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>) {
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
      const { data, error } = await client.CreditNotes(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.CreditNotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCurrenciesQueryOptions(options?: Parameters<typeof client.Currencies.get>[0]) {
  return {
    queryKey: getCurrenciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
          ReturnType<typeof getCurrenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCurrenciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Currencies.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Currencies.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Currencies.put>[0]
            options?: Parameters<typeof client.Currencies.put>[1]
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

export function getExpenseClaimsQueryOptions(
  options?: Parameters<typeof client.ExpenseClaims.get>[0],
) {
  return {
    queryKey: getExpenseClaimsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ExpenseClaims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExpenseClaims<
  TData = Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
          ReturnType<typeof getExpenseClaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ExpenseClaims.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExpenseClaimsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ExpenseClaims.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ExpenseClaims.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ExpenseClaims.put>[0]
            options?: Parameters<typeof client.ExpenseClaims.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
) {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}', toValue(params)] as const
}

export function getExpenseClaimsExpenseClaimIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
  options?: Parameters<ReturnType<typeof client.ExpenseClaims>['get']>[0],
) {
  return {
    queryKey: computed(() => getExpenseClaimsExpenseClaimIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ExpenseClaims(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExpenseClaimsExpenseClaimIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExpenseClaimsExpenseClaimIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ExpenseClaims(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>) {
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
      const { data, error } = await client.ExpenseClaims(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
) {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}/History', toValue(params)] as const
}

export function getExpenseClaimsExpenseClaimIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
  options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getExpenseClaimsExpenseClaimIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ExpenseClaims(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExpenseClaimsExpenseClaimIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExpenseClaimsExpenseClaimIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ExpenseClaims(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>) {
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
      const { data, error } = await client.ExpenseClaims(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ExpenseClaims>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInvoicesQueryOptions(options?: Parameters<typeof client.Invoices.get>[0]) {
  return {
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Invoices.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Invoices.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Invoices.put>[0]
            options?: Parameters<typeof client.Invoices.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Invoices.post>[0]
            options?: Parameters<typeof client.Invoices.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Invoices', '/Invoices/{InvoiceID}', toValue(params), keyArgs] as const
}

export function getInvoicesInvoiceIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesInvoiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesInvoiceIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInvoicesInvoiceIDMutationKey() {
  return ['Invoices', '/Invoices/{InvoiceID}', 'POST'] as const
}

export function getPostInvoicesInvoiceIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>) {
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
      const { data, error } = await client.Invoices(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesInvoiceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInvoicesInvoiceIDPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
) {
  return ['Invoices', '/Invoices/{InvoiceID}/pdf', toValue(params)] as const
}

export function getInvoicesInvoiceIDPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.Invoices>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDPdfQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDPdfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInvoicesInvoiceIDPdfQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInvoicesInvoiceIDAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments', toValue(params)] as const
}

export function getInvoicesInvoiceIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.Invoices>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInvoicesInvoiceIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
) {
  return [
    'Invoices',
    '/Invoices/{InvoiceID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInvoicesInvoiceIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInvoicesInvoiceIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInvoicesInvoiceIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
) {
  return [
    'Invoices',
    '/Invoices/{InvoiceID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInvoicesInvoiceIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDAttachmentsFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInvoicesInvoiceIDAttachmentsFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Invoices(toValue(params))
        .Attachments(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Invoices(toValue(params))
        .Attachments(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
) {
  return ['Invoices', '/Invoices/{InvoiceID}/OnlineInvoice', toValue(params)] as const
}

export function getInvoicesInvoiceIDOnlineInvoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDOnlineInvoiceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .OnlineInvoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDOnlineInvoiceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInvoicesInvoiceIDOnlineInvoiceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .OnlineInvoice.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>) {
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
      const { data, error } = await client.Invoices(toValue(params)).Email.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInvoicesInvoiceIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
) {
  return ['Invoices', '/Invoices/{InvoiceID}/History', toValue(params)] as const
}

export function getInvoicesInvoiceIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.Invoices>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesInvoiceIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Invoices(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesInvoiceIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInvoicesInvoiceIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Invoices(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>) {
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
      const { data, error } = await client.Invoices(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInvoiceRemindersSettingsQueryOptions(
  options?: Parameters<typeof client.InvoiceReminders.Settings.get>[0],
) {
  return {
    queryKey: getInvoiceRemindersSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.InvoiceReminders.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoiceRemindersSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.InvoiceReminders.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInvoiceRemindersSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.InvoiceReminders.Settings.get({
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

export function getItemsQueryKey(options?: Parameters<typeof client.Items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items', keyArgs] as const
}

export function getItemsQueryOptions(options?: Parameters<typeof client.Items.get>[0]) {
  return {
    queryKey: getItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItems<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
          ReturnType<typeof getItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Items.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Items.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Items.put>[0]
            options?: Parameters<typeof client.Items.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Items.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Items.post>[0]
            options?: Parameters<typeof client.Items.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{ItemID}', toValue(params), keyArgs] as const
}

export function getItemsItemIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostItemsItemIDMutationKey() {
  return ['Items', '/Items/{ItemID}', 'POST'] as const
}

export function getPostItemsItemIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getItemsItemIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{ItemID}/History', toValue(params)] as const
}

export function getItemsItemIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIDHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['History']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getJournalsQueryOptions(options?: Parameters<typeof client.Journals.get>[0]) {
  return {
    queryKey: getJournalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Journals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJournals<
  TData = Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
          ReturnType<typeof getJournalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Journals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJournalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Journals.get({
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

export function getJournalsJournalIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Journals>[0]>,
) {
  return ['Journals', '/Journals/{JournalID}', toValue(params)] as const
}

export function getJournalsJournalIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Journals>[0]>,
  options?: Parameters<ReturnType<typeof client.Journals>['get']>[0],
) {
  return {
    queryKey: computed(() => getJournalsJournalIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Journals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJournalsJournalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Journals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJournalsJournalIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getJournalsJournalIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Journals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJournalsJournalNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Journals>[0]>,
) {
  return ['Journals', '/Journals/{JournalNumber}', toValue(params)] as const
}

export function getJournalsJournalNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Journals>[0]>,
  options?: Parameters<ReturnType<typeof client.Journals>['get']>[0],
) {
  return {
    queryKey: computed(() => getJournalsJournalNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Journals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJournalsJournalNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Journals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJournalsJournalNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getJournalsJournalNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Journals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getLinkedTransactionsQueryOptions(
  options?: Parameters<typeof client.LinkedTransactions.get>[0],
) {
  return {
    queryKey: getLinkedTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LinkedTransactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LinkedTransactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LinkedTransactions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinkedTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LinkedTransactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinkedTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LinkedTransactions.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LinkedTransactions.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LinkedTransactions.put>[0]
            options?: Parameters<typeof client.LinkedTransactions.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>,
) {
  return [
    'LinkedTransactions',
    '/LinkedTransactions/{LinkedTransactionID}',
    toValue(params),
  ] as const
}

export function getLinkedTransactionsLinkedTransactionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>,
  options?: Parameters<ReturnType<typeof client.LinkedTransactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getLinkedTransactionsLinkedTransactionIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .LinkedTransactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinkedTransactionsLinkedTransactionIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLinkedTransactionsLinkedTransactionIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .LinkedTransactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>) {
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
      const { data, error } = await client.LinkedTransactions(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>) {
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
      const { data, error } = await client.LinkedTransactions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.LinkedTransactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getManualJournalsQueryOptions(
  options?: Parameters<typeof client.ManualJournals.get>[0],
) {
  return {
    queryKey: getManualJournalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ManualJournals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useManualJournals<
  TData = Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
          ReturnType<typeof getManualJournalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ManualJournals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getManualJournalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ManualJournals.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ManualJournals.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ManualJournals.put>[0]
            options?: Parameters<typeof client.ManualJournals.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ManualJournals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ManualJournals.post>[0]
            options?: Parameters<typeof client.ManualJournals.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}', toValue(params)] as const
}

export function getManualJournalsManualJournalIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: Parameters<ReturnType<typeof client.ManualJournals>['get']>[0],
) {
  return {
    queryKey: computed(() => getManualJournalsManualJournalIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ManualJournals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManualJournalsManualJournalIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getManualJournalsManualJournalIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ManualJournals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>) {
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
      const { data, error } = await client.ManualJournals(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
) {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments',
    toValue(params),
  ] as const
}

export function getManualJournalsManualJournalIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getManualJournalsManualJournalIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ManualJournals(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManualJournalsManualJournalIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getManualJournalsManualJournalIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ManualJournals(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
) {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ManualJournals(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getManualJournalsManualJournalIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ManualJournals(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getManualJournalsManualJournalIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
) {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getManualJournalsManualJournalIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManualJournalsManualJournalIDAttachmentsFileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ManualJournals(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getManualJournalsManualJournalIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getManualJournalsManualJournalIDAttachmentsFileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ManualJournals(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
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
        .ManualJournals(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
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
        .ManualJournals(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/History', toValue(params)] as const
}

export function getManualJournalsManualJournalIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getManualJournalsManualJournalIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ManualJournals(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManualJournalsManualJournalIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getManualJournalsManualJournalIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ManualJournals(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>) {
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
      const { data, error } = await client
        .ManualJournals(toValue(params))
        .History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ManualJournals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrganisationQueryOptions(
  options?: Parameters<typeof client.Organisation.get>[0],
) {
  return {
    queryKey: getOrganisationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Organisation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisation<
  TData = Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganisationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Organisation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganisationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Organisation.get({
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

export function getOrganisationActionsQueryKey() {
  return ['Organisation', '/Organisation/Actions'] as const
}

export function getOrganisationActionsQueryOptions(
  options?: Parameters<typeof client.Organisation.Actions.get>[0],
) {
  return {
    queryKey: getOrganisationActionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Organisation.Actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Organisation.Actions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Organisation.Actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganisationActionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Organisation.Actions.get({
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

export function getOrganisationOrganisationIDCISSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Organisation>[0]>,
) {
  return ['Organisation', '/Organisation/{OrganisationID}/CISSettings', toValue(params)] as const
}

export function getOrganisationOrganisationIDCISSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Organisation>[0]>,
  options?: Parameters<ReturnType<typeof client.Organisation>['CISSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationOrganisationIDCISSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Organisation(toValue(params))
        .CISSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Organisation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationOrganisationIDCISSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationOrganisationIDCISSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Organisation(toValue(params))
          .CISSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOverpaymentsQueryKey(options?: Parameters<typeof client.Overpayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Overpayments', '/Overpayments', keyArgs] as const
}

export function getOverpaymentsQueryOptions(
  options?: Parameters<typeof client.Overpayments.get>[0],
) {
  return {
    queryKey: getOverpaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Overpayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOverpayments<
  TData = Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
          ReturnType<typeof getOverpaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Overpayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOverpaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Overpayments.get({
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

export function getOverpaymentsOverpaymentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
) {
  return ['Overpayments', '/Overpayments/{OverpaymentID}', toValue(params)] as const
}

export function getOverpaymentsOverpaymentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  options?: Parameters<ReturnType<typeof client.Overpayments>['get']>[0],
) {
  return {
    queryKey: computed(() => getOverpaymentsOverpaymentIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Overpayments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOverpaymentsOverpaymentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOverpaymentsOverpaymentIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Overpayments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>) {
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
      const { data, error } = await client
        .Overpayments(toValue(params))
        .Allocations.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Overpayments>['Allocations']>[0]>,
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
        .Overpayments(toValue(params))
        .Allocations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Overpayments>['Allocations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
) {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/History', toValue(params)] as const
}

export function getOverpaymentsOverpaymentIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  options?: Parameters<ReturnType<typeof client.Overpayments>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getOverpaymentsOverpaymentIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Overpayments(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOverpaymentsOverpaymentIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOverpaymentsOverpaymentIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Overpayments(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>) {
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
      const { data, error } = await client.Overpayments(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Overpayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPaymentsQueryOptions(options?: Parameters<typeof client.Payments.get>[0]) {
  return {
    queryKey: getPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayments<
  TData = Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Payments.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Payments.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Payments.put>[0]
            options?: Parameters<typeof client.Payments.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Payments.post>[0]
            options?: Parameters<typeof client.Payments.post>[1]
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

export function getPaymentsPaymentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
) {
  return ['Payments', '/Payments/{PaymentID}', toValue(params)] as const
}

export function getPaymentsPaymentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
  options?: Parameters<ReturnType<typeof client.Payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentsPaymentIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsPaymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsPaymentIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentsPaymentIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPaymentsPaymentIDMutationKey() {
  return ['Payments', '/Payments/{PaymentID}', 'POST'] as const
}

export function getPostPaymentsPaymentIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>) {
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
      const { data, error } = await client.Payments(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsPaymentID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPaymentsPaymentIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
) {
  return ['Payments', '/Payments/{PaymentID}/History', toValue(params)] as const
}

export function getPaymentsPaymentIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
  options?: Parameters<ReturnType<typeof client.Payments>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentsPaymentIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Payments(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsPaymentIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPaymentsPaymentIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Payments(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>) {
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
      const { data, error } = await client.Payments(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPaymentServicesQueryOptions(
  options?: Parameters<typeof client.PaymentServices.get>[0],
) {
  return {
    queryKey: getPaymentServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PaymentServices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentServices<
  TData = Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PaymentServices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PaymentServices.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PaymentServices.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PaymentServices.put>[0]
            options?: Parameters<typeof client.PaymentServices.put>[1]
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

export function getPrepaymentsQueryOptions(options?: Parameters<typeof client.Prepayments.get>[0]) {
  return {
    queryKey: getPrepaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Prepayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePrepayments<
  TData = Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
          ReturnType<typeof getPrepaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Prepayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPrepaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Prepayments.get({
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

export function getPrepaymentsPrepaymentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
) {
  return ['Prepayments', '/Prepayments/{PrepaymentID}', toValue(params)] as const
}

export function getPrepaymentsPrepaymentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  options?: Parameters<ReturnType<typeof client.Prepayments>['get']>[0],
) {
  return {
    queryKey: computed(() => getPrepaymentsPrepaymentIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Prepayments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPrepaymentsPrepaymentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPrepaymentsPrepaymentIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Prepayments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>) {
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
      const { data, error } = await client
        .Prepayments(toValue(params))
        .Allocations.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Prepayments>['Allocations']>[0]>,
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
        .Prepayments(toValue(params))
        .Allocations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Prepayments>['Allocations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
) {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/History', toValue(params)] as const
}

export function getPrepaymentsPrepaymentIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  options?: Parameters<ReturnType<typeof client.Prepayments>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getPrepaymentsPrepaymentIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Prepayments(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPrepaymentsPrepaymentIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPrepaymentsPrepaymentIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Prepayments(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>) {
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
      const { data, error } = await client.Prepayments(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Prepayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPurchaseOrdersQueryOptions(
  options?: Parameters<typeof client.PurchaseOrders.get>[0],
) {
  return {
    queryKey: getPurchaseOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PurchaseOrders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
          ReturnType<typeof getPurchaseOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PurchaseOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPurchaseOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PurchaseOrders.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PurchaseOrders.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PurchaseOrders.put>[0]
            options?: Parameters<typeof client.PurchaseOrders.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PurchaseOrders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PurchaseOrders.post>[0]
            options?: Parameters<typeof client.PurchaseOrders.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/pdf', toValue(params)] as const
}

export function getPurchaseOrdersPurchaseOrderIDPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDPdfQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderIDPdfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDPdfQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPurchaseOrdersPurchaseOrderIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}', toValue(params)] as const
}

export function getPurchaseOrdersPurchaseOrderIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0],
) {
  return {
    queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>) {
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
      const { data, error } = await client.PurchaseOrders(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderNumber}', toValue(params)] as const
}

export function getPurchaseOrdersPurchaseOrderNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0],
) {
  return {
    queryKey: computed(() => getPurchaseOrdersPurchaseOrderNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPurchaseOrdersPurchaseOrderNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPurchaseOrdersPurchaseOrderIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/History', toValue(params)] as const
}

export function getPurchaseOrdersPurchaseOrderIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>) {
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
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
) {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments',
    toValue(params),
  ] as const
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPurchaseOrdersPurchaseOrderIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
) {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
) {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PurchaseOrders(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PurchaseOrders(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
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
        .PurchaseOrders(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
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
        .PurchaseOrders(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.PurchaseOrders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
              >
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
        { mutationFn?: unknown }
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

export function getQuotesQueryOptions(options?: Parameters<typeof client.Quotes.get>[0]) {
  return {
    queryKey: getQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Quotes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Quotes.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Quotes.put>[0]
            options?: Parameters<typeof client.Quotes.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Quotes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Quotes.post>[0]
            options?: Parameters<typeof client.Quotes.post>[1]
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

export function getQuotesQuoteIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
) {
  return ['Quotes', '/Quotes/{QuoteID}', toValue(params)] as const
}

export function getQuotesQuoteIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.Quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQuotesQuoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostQuotesQuoteIDMutationKey() {
  return ['Quotes', '/Quotes/{QuoteID}', 'POST'] as const
}

export function getPostQuotesQuoteIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>) {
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
      const { data, error } = await client.Quotes(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getQuotesQuoteIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
) {
  return ['Quotes', '/Quotes/{QuoteID}/History', toValue(params)] as const
}

export function getQuotesQuoteIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.Quotes>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Quotes(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Quotes(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>) {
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
      const { data, error } = await client.Quotes(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getQuotesQuoteIDPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
) {
  return ['Quotes', '/Quotes/{QuoteID}/pdf', toValue(params)] as const
}

export function getQuotesQuoteIDPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.Quotes>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIDPdfQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Quotes(toValue(params))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIDPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Quotes>['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIDPdfQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Quotes(toValue(params))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuotesQuoteIDAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments', toValue(params)] as const
}

export function getQuotesQuoteIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.Quotes>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Quotes(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Quotes(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuotesQuoteIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
) {
  return [
    'Quotes',
    '/Quotes/{QuoteID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getQuotesQuoteIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIDAttachmentsAttachmentIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Quotes(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIDAttachmentsAttachmentIDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Quotes(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuotesQuoteIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
) {
  return [
    'Quotes',
    '/Quotes/{QuoteID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getQuotesQuoteIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIDAttachmentsFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Quotes(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIDAttachmentsFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Quotes(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Quotes(toValue(params))
        .Attachments(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Quotes(toValue(params))
        .Attachments(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>
            >,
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
        { mutationFn?: unknown }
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

export function getReceiptsQueryOptions(options?: Parameters<typeof client.Receipts.get>[0]) {
  return {
    queryKey: getReceiptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReceiptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Receipts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Receipts.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Receipts.put>[0]
            options?: Parameters<typeof client.Receipts.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Receipts', '/Receipts/{ReceiptID}', toValue(params), keyArgs] as const
}

export function getReceiptsReceiptIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getReceiptsReceiptIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReceiptsReceiptID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReceiptsReceiptIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReceiptsReceiptIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostReceiptsReceiptIDMutationKey() {
  return ['Receipts', '/Receipts/{ReceiptID}', 'POST'] as const
}

export function getPostReceiptsReceiptIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>) {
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
      const { data, error } = await client.Receipts(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReceiptsReceiptID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments', toValue(params)] as const
}

export function getReceiptsReceiptIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.Receipts>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getReceiptsReceiptIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Receipts(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReceiptsReceiptIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReceiptsReceiptIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Receipts(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
) {
  return [
    'Receipts',
    '/Receipts/{ReceiptID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getReceiptsReceiptIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Receipts(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getReceiptsReceiptIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Receipts(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReceiptsReceiptIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
) {
  return [
    'Receipts',
    '/Receipts/{ReceiptID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getReceiptsReceiptIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getReceiptsReceiptIDAttachmentsFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Receipts(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getReceiptsReceiptIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReceiptsReceiptIDAttachmentsFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Receipts(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Receipts(toValue(params))
        .Attachments(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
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
      const { data, error } = await client
        .Receipts(toValue(params))
        .Attachments(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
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

export function getReceiptsReceiptIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
) {
  return ['Receipts', '/Receipts/{ReceiptID}/History', toValue(params)] as const
}

export function getReceiptsReceiptIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.Receipts>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getReceiptsReceiptIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Receipts(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReceiptsReceiptIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReceiptsReceiptIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Receipts(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>) {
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
      const { data, error } = await client.Receipts(toValue(params)).History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getRepeatingInvoicesQueryOptions(
  options?: Parameters<typeof client.RepeatingInvoices.get>[0],
) {
  return {
    queryKey: getRepeatingInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.RepeatingInvoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.RepeatingInvoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.RepeatingInvoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepeatingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.RepeatingInvoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepeatingInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.RepeatingInvoices.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RepeatingInvoices.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RepeatingInvoices.put>[0]
            options?: Parameters<typeof client.RepeatingInvoices.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RepeatingInvoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RepeatingInvoices.post>[0]
            options?: Parameters<typeof client.RepeatingInvoices.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
) {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}', toValue(params)] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getRepeatingInvoicesRepeatingInvoiceIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .RepeatingInvoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepeatingInvoicesRepeatingInvoiceIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .RepeatingInvoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>) {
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
      const { data, error } = await client.RepeatingInvoices(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments',
    toValue(params),
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .RepeatingInvoices(toValue(params))
        .Attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepeatingInvoicesRepeatingInvoiceIDAttachmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .RepeatingInvoices(toValue(params))
          .Attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{AttachmentID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .RepeatingInvoices(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .RepeatingInvoices(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .RepeatingInvoices(toValue(params))
        .Attachments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .RepeatingInvoices(toValue(params))
          .Attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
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
        .RepeatingInvoices(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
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
        .RepeatingInvoices(toValue(params))
        .Attachments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/History',
    toValue(params),
  ] as const
}

export function getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .RepeatingInvoices(toValue(params))
        .History.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepeatingInvoicesRepeatingInvoiceIDHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .RepeatingInvoices(toValue(params))
          .History.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>) {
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
      const { data, error } = await client
        .RepeatingInvoices(toValue(params))
        .History.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.RepeatingInvoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getReportsTenNinetyNineQueryOptions(
  options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0],
) {
  return {
    queryKey: getReportsTenNinetyNineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.TenNinetyNine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsTenNinetyNineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsTenNinetyNineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.TenNinetyNine.get({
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

export function getReportsAgedPayablesByContactQueryKey(
  options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/AgedPayablesByContact', keyArgs] as const
}

export function getReportsAgedPayablesByContactQueryOptions(
  options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0],
) {
  return {
    queryKey: getReportsAgedPayablesByContactQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.AgedPayablesByContact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsAgedPayablesByContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getReportsAgedPayablesByContactQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.AgedPayablesByContact.get({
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

export function getReportsAgedReceivablesByContactQueryKey(
  options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/AgedReceivablesByContact', keyArgs] as const
}

export function getReportsAgedReceivablesByContactQueryOptions(
  options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0],
) {
  return {
    queryKey: getReportsAgedReceivablesByContactQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.AgedReceivablesByContact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsAgedReceivablesByContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getReportsAgedReceivablesByContactQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.AgedReceivablesByContact.get({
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

export function getReportsBalanceSheetQueryKey(
  options?: Parameters<typeof client.Reports.BalanceSheet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BalanceSheet', keyArgs] as const
}

export function getReportsBalanceSheetQueryOptions(
  options?: Parameters<typeof client.Reports.BalanceSheet.get>[0],
) {
  return {
    queryKey: getReportsBalanceSheetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.BalanceSheet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsBalanceSheetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.BalanceSheet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsBalanceSheetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.BalanceSheet.get({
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

export function getReportsBankSummaryQueryKey(
  options?: Parameters<typeof client.Reports.BankSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BankSummary', keyArgs] as const
}

export function getReportsBankSummaryQueryOptions(
  options?: Parameters<typeof client.Reports.BankSummary.get>[0],
) {
  return {
    queryKey: getReportsBankSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.BankSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.BankSummary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsBankSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.BankSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsBankSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.BankSummary.get({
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

export function getReportsReportIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Reports>[0]>,
) {
  return ['Reports', '/Reports/{ReportID}', toValue(params)] as const
}

export function getReportsReportIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Reports>[0]>,
  options?: Parameters<ReturnType<typeof client.Reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsReportIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsReportID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsReportIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsReportIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportsBudgetSummaryQueryKey(
  options?: Parameters<typeof client.Reports.BudgetSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BudgetSummary', keyArgs] as const
}

export function getReportsBudgetSummaryQueryOptions(
  options?: Parameters<typeof client.Reports.BudgetSummary.get>[0],
) {
  return {
    queryKey: getReportsBudgetSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.BudgetSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsBudgetSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.BudgetSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsBudgetSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.BudgetSummary.get({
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

export function getReportsExecutiveSummaryQueryKey(
  options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/ExecutiveSummary', keyArgs] as const
}

export function getReportsExecutiveSummaryQueryOptions(
  options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0],
) {
  return {
    queryKey: getReportsExecutiveSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.ExecutiveSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsExecutiveSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsExecutiveSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.ExecutiveSummary.get({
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

export function getReportsQueryKey() {
  return ['Reports', '/Reports'] as const
}

export function getReportsQueryOptions(options?: Parameters<typeof client.Reports.get>[0]) {
  return {
    queryKey: getReportsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReports<
  TData = Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
          ReturnType<typeof getReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.get({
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

export function getReportsProfitAndLossQueryKey(
  options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/ProfitAndLoss', keyArgs] as const
}

export function getReportsProfitAndLossQueryOptions(
  options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0],
) {
  return {
    queryKey: getReportsProfitAndLossQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.ProfitAndLoss.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsProfitAndLossQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsProfitAndLossQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.ProfitAndLoss.get({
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

export function getReportsTrialBalanceQueryKey(
  options?: Parameters<typeof client.Reports.TrialBalance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/TrialBalance', keyArgs] as const
}

export function getReportsTrialBalanceQueryOptions(
  options?: Parameters<typeof client.Reports.TrialBalance.get>[0],
) {
  return {
    queryKey: getReportsTrialBalanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reports.TrialBalance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsTrialBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reports.TrialBalance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsTrialBalanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reports.TrialBalance.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Setup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Setup.post>[0]
            options?: Parameters<typeof client.Setup.post>[1]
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

export function getTaxRatesQueryOptions(options?: Parameters<typeof client.TaxRates.get>[0]) {
  return {
    queryKey: getTaxRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.TaxRates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxRates<
  TData = Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
          ReturnType<typeof getTaxRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TaxRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.TaxRates.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TaxRates.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TaxRates.put>[0]
            options?: Parameters<typeof client.TaxRates.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TaxRates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TaxRates.post>[0]
            options?: Parameters<typeof client.TaxRates.post>[1]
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

export function getTaxRatesTaxTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.TaxRates>[0]>,
) {
  return ['TaxRates', '/TaxRates/{TaxType}', toValue(params)] as const
}

export function getTaxRatesTaxTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.TaxRates>[0]>,
  options?: Parameters<ReturnType<typeof client.TaxRates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaxRatesTaxTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .TaxRates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTaxRatesTaxType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.TaxRates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxRatesTaxTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.TaxRates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaxRatesTaxTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .TaxRates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrackingCategoriesQueryKey(
  options?: Parameters<typeof client.TrackingCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['TrackingCategories', '/TrackingCategories', keyArgs] as const
}

export function getTrackingCategoriesQueryOptions(
  options?: Parameters<typeof client.TrackingCategories.get>[0],
) {
  return {
    queryKey: getTrackingCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.TrackingCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.TrackingCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.TrackingCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrackingCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.TrackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrackingCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.TrackingCategories.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.TrackingCategories.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.TrackingCategories.put>[0]
            options?: Parameters<typeof client.TrackingCategories.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
) {
  return [
    'TrackingCategories',
    '/TrackingCategories/{TrackingCategoryID}',
    toValue(params),
  ] as const
}

export function getTrackingCategoriesTrackingCategoryIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.TrackingCategories>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrackingCategoriesTrackingCategoryIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .TrackingCategories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrackingCategoriesTrackingCategoryIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTrackingCategoriesTrackingCategoryIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .TrackingCategories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>) {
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
      const { data, error } = await client.TrackingCategories(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>) {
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
      const { data, error } = await client.TrackingCategories(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>) {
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
      const { data, error } = await client
        .TrackingCategories(toValue(params))
        .Options.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0]>,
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
        .TrackingCategories(toValue(params))
        .Options(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0]>,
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
        .TrackingCategories(toValue(params))
        .Options(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.TrackingCategories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersQueryOptions(options?: Parameters<typeof client.Users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Users.get({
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

export function getUsersUserIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
) {
  return ['Users', '/Users/{UserID}', toValue(params)] as const
}

export function getUsersUserIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
