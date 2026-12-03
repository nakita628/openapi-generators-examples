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

export function getAccountingKey() {
  return ['accounting'] as const
}

export function getBrowserKey() {
  return ['browser'] as const
}

export function getCustomersKey() {
  return ['customers'] as const
}

export function getDictionariesKey() {
  return ['dictionaries'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getLicenseKey() {
  return ['license'] as const
}

export function getMacrosKey() {
  return ['macros'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getQuotesKey() {
  return ['quotes'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getSubscriptionKey() {
  return ['subscription'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getAccountingCustomersInvoicesQueryKey(
  options?: Parameters<typeof client.accounting.customers.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/invoices', keyArgs] as const
}

export function getAccountingCustomersInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.accounting.customers.invoices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.customers.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.customers.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountingCustomersInvoicesMutationKey() {
  return ['accounting', '/accounting/customers/invoices', 'POST'] as const
}

export function getPostAccountingCustomersInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.customers.invoices.post>[0]
      options?: Parameters<typeof client.accounting.customers.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounting.customers.invoices.post>[0]
          options?: Parameters<typeof client.accounting.customers.invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountingCustomersInvoicesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountingCustomersInvoicesDocumentsMutationKey() {
  return ['accounting', '/accounting/customers/invoices/documents', 'POST'] as const
}

export function getPostAccountingCustomersInvoicesDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.customers.invoices.documents.post>[0]
      options?: Parameters<typeof client.accounting.customers.invoices.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers.invoices.documents.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoicesDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounting.customers.invoices.documents.post>[0]
          options?: Parameters<typeof client.accounting.customers.invoices.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountingCustomersInvoicesDocumentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingCustomersInvoicesIdsQueryKey(
  options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/invoices/ids', keyArgs] as const
}

export function getAccountingCustomersInvoicesIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesIdsQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers.invoices.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoicesIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoicesIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountingCustomersInvoicesSendRemindersMutationKey() {
  return ['accounting', '/accounting/customers/invoices/sendReminders', 'POST'] as const
}

export function getPostAccountingCustomersInvoicesSendRemindersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[0]
      options?: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesSendRemindersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers.invoices.sendReminders.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoicesSendReminders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[0]
          options?: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountingCustomersInvoicesSendRemindersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingCustomersInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/invoices/{invoiceId}', params, keyArgs] as const
}

export function getAccountingCustomersInvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesInvoiceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountingCustomersInvoicesInvoiceIdMutationKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}', 'DELETE'] as const
}

export function getDeleteAccountingCustomersInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.customers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingCustomersInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingCustomersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountingCustomersInvoicesInvoiceIdMutationOptions<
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

export function getAccountingCustomersInvoicesInvoiceIdDatesQueryKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/dates', params] as const
}

export function getAccountingCustomersInvoicesInvoiceIdDatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDatesQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesInvoiceIdDatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoicesInvoiceIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdDatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoicesInvoiceIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdDatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/document', params] as const
}

export function getAccountingCustomersInvoicesInvoiceIdDocumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<
    ReturnType<typeof client.accounting.customers.invoices>['document']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .document.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoicesInvoiceIdDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['document']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdDocumentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoicesInvoiceIdDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['document']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdDocumentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountingCustomersInvoicesInvoiceIdDuplicateMutationKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/duplicate', 'POST'] as const
}

export function getPostAccountingCustomersInvoicesInvoiceIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.customers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesInvoiceIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoicesInvoiceIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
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
  const mutationDefaults = getPostAccountingCustomersInvoicesInvoiceIdDuplicateMutationOptions<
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

export function getPostAccountingCustomersInvoicesInvoiceIdDuplicateProFormaMutationKey() {
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}/duplicate/proForma',
    'POST',
  ] as const
}

export function getPostAccountingCustomersInvoicesInvoiceIdDuplicateProFormaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.customers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesInvoiceIdDuplicateProFormaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .duplicate.proForma.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoicesInvoiceIdDuplicateProForma<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.accounting.customers.invoices
              >['duplicate']['proForma']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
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
    getPostAccountingCustomersInvoicesInvoiceIdDuplicateProFormaMutationOptions<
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

export function getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/paymentTerms', params] as const
}

export function getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<
    ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .paymentTerms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoicesInvoiceIdPaymentTerms<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoicesInvoiceIdPaymentTerms<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/payments', params] as const
}

export function getAccountingCustomersInvoicesInvoiceIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<
    ReturnType<typeof client.accounting.customers.invoices>['payments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey>
  >({
    queryKey: getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingCustomersInvoicesInvoiceIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdPaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingCustomersInvoicesInvoiceIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingCustomersInvoicesInvoiceIdPaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountingCustomersInvoicesInvoiceIdPaymentsMutationKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/payments', 'POST'] as const
}

export function getPostAccountingCustomersInvoicesInvoiceIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.customers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesInvoiceIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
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
  const mutationDefaults = getPostAccountingCustomersInvoicesInvoiceIdPaymentsMutationOptions<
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

export function getPostAccountingCustomersInvoicesInvoiceIdSendReminderMutationKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/sendReminder', 'POST'] as const
}

export function getPostAccountingCustomersInvoicesInvoiceIdSendReminderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.customers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersInvoicesInvoiceIdSendReminderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers
        .invoices(params)
        .sendReminder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomersInvoicesInvoiceIdSendReminder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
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
  const mutationDefaults = getPostAccountingCustomersInvoicesInvoiceIdSendReminderMutationOptions<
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

export function getDeleteAccountingCustomersPaymentsPaymentIdMutationKey() {
  return ['accounting', '/accounting/customers/payments/{paymentId}', 'DELETE'] as const
}

export function getDeleteAccountingCustomersPaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.customers.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingCustomersPaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers
        .payments(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingCustomersPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.customers.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountingCustomersPaymentsPaymentIdMutationOptions<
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

export function getAccountingProvidersInvoicesQueryKey(
  options?: Parameters<typeof client.accounting.providers.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/providers/invoices', keyArgs] as const
}

export function getAccountingProvidersInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.accounting.providers.invoices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingProvidersInvoicesQueryKey>
  >({
    queryKey: getAccountingProvidersInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.providers.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingProvidersInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.providers.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingProvidersInvoicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingProvidersInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.providers.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingProvidersInvoicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountingProvidersInvoicesMutationKey() {
  return ['accounting', '/accounting/providers/invoices', 'POST'] as const
}

export function getPostAccountingProvidersInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.providers.invoices.post>[0]
      options?: Parameters<typeof client.accounting.providers.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingProvidersInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.providers.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingProvidersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounting.providers.invoices.post>[0]
          options?: Parameters<typeof client.accounting.providers.invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountingProvidersInvoicesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingProvidersInvoicesIdsQueryKey(
  options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/providers/invoices/ids', keyArgs] as const
}

export function getAccountingProvidersInvoicesIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingProvidersInvoicesIdsQueryKey>
  >({
    queryKey: getAccountingProvidersInvoicesIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.providers.invoices.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingProvidersInvoicesIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingProvidersInvoicesIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingProvidersInvoicesIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingProvidersInvoicesIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountingProvidersInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}', params] as const
}

export function getAccountingProvidersInvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getAccountingProvidersInvoicesInvoiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingProvidersInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingProvidersInvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingProvidersInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingProvidersInvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountingProvidersInvoicesInvoiceIdMutationKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}', 'DELETE'] as const
}

export function getDeleteAccountingProvidersInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.providers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingProvidersInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingProvidersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountingProvidersInvoicesInvoiceIdMutationOptions<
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

export function getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/document', params] as const
}

export function getAccountingProvidersInvoicesInvoiceIdDocumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: Parameters<
    ReturnType<typeof client.accounting.providers.invoices>['document']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey>
  >({
    queryKey: getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .document.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingProvidersInvoicesInvoiceIdDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['document']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingProvidersInvoicesInvoiceIdDocumentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingProvidersInvoicesInvoiceIdDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['document']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingProvidersInvoicesInvoiceIdDocumentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/payments', params] as const
}

export function getAccountingProvidersInvoicesInvoiceIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: Parameters<
    ReturnType<typeof client.accounting.providers.invoices>['payments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey>
  >({
    queryKey: getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountingProvidersInvoicesInvoiceIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountingProvidersInvoicesInvoiceIdPaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountingProvidersInvoicesInvoiceIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountingProvidersInvoicesInvoiceIdPaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountingProvidersInvoicesInvoiceIdPaymentsMutationKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/payments', 'POST'] as const
}

export function getPostAccountingProvidersInvoicesInvoiceIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.providers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingProvidersInvoicesInvoiceIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingProvidersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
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
  const mutationDefaults = getPostAccountingProvidersInvoicesInvoiceIdPaymentsMutationOptions<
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

export function getPostAccountingProvidersInvoicesInvoiceIdSendMutationKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/send', 'POST'] as const
}

export function getPostAccountingProvidersInvoicesInvoiceIdSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.providers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.providers.invoices>['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingProvidersInvoicesInvoiceIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingProvidersInvoicesInvoiceIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.accounting.providers.invoices>['send']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.providers.invoices>['send']['post']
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
  const mutationDefaults = getPostAccountingProvidersInvoicesInvoiceIdSendMutationOptions<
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

export function getPostAccountingProvidersInvoicesInvoiceIdStatusMutationKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/status', 'POST'] as const
}

export function getPostAccountingProvidersInvoicesInvoiceIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.providers.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounting.providers.invoices>['status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingProvidersInvoicesInvoiceIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.providers
        .invoices(params)
        .status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingProvidersInvoicesInvoiceIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounting.providers.invoices>['status']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounting.providers.invoices>['status']['post']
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
  const mutationDefaults = getPostAccountingProvidersInvoicesInvoiceIdStatusMutationOptions<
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

export function getDeleteAccountingProvidersPaymentsPaymentIdMutationKey() {
  return ['accounting', '/accounting/providers/payments/{paymentId}', 'DELETE'] as const
}

export function getDeleteAccountingProvidersPaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounting.providers.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingProvidersPaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.providers
        .payments(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingProvidersPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounting.providers.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountingProvidersPaymentsPaymentIdMutationOptions<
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

export function getBrowserQueryKey(options?: Parameters<typeof client.browser.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser', keyArgs] as const
}

export function getBrowserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.get>>['error'], null>,
>(options?: Parameters<typeof client.browser.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserQueryKey>
  >({
    queryKey: getBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBrowser<
  TData = Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.browser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrowser<
  TData = Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.browser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBrowserCsvQueryKey(options?: Parameters<typeof client.browser.csv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/csv', keyArgs] as const
}

export function getBrowserCsvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.csv.get>>['error'], null>,
>(options?: Parameters<typeof client.browser.csv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserCsvQueryKey>
  >({
    queryKey: getBrowserCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser.csv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserCsv<
  TData = Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.csv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.browser.csv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrowserCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrowserCsv<
  TData = Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.csv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.browser.csv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrowserCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBrowserViewsDetailsForClassNameQueryKey(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/views/details/for/{className}', params, keyArgs] as const
}

export function getBrowserViewsDetailsForClassNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsDetailsForClassNameQueryKey>
  >({
    queryKey: getBrowserViewsDetailsForClassNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser.views.details
        .for(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsDetailsForClassName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsDetailsForClassNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsDetailsForClassNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsDetailsForClassName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsDetailsForClassNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsDetailsForClassNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBrowserViewsDetailsForClassNameViewIdQueryKey(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'browser',
    '/browser/views/details/for/{className}/{viewId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBrowserViewsDetailsForClassNameViewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsDetailsForClassNameViewIdQueryKey>
  >({
    queryKey: getBrowserViewsDetailsForClassNameViewIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser.views.details
        .for(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsDetailsForClassNameViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsDetailsForClassNameViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsDetailsForClassNameViewIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsDetailsForClassNameViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsDetailsForClassNameViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsDetailsForClassNameViewIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBrowserViewsDetailsForClassNameViewIdMutationKey() {
  return ['browser', '/browser/views/details/for/{className}/{viewId}', 'POST'] as const
}

export function getPostBrowserViewsDetailsForClassNameViewIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrowserViewsDetailsForClassNameViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views.details
        .for(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBrowserViewsDetailsForClassNameViewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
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
  const mutationDefaults = getPostBrowserViewsDetailsForClassNameViewIdMutationOptions<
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

export function getBrowserViewsForClassNameQueryKey(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/views/for/{className}', params, keyArgs] as const
}

export function getBrowserViewsForClassNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsForClassNameQueryKey>
  >({
    queryKey: getBrowserViewsForClassNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser.views
        .for(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsForClassName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsForClassNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsForClassNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsForClassName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsForClassNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsForClassNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBrowserViewsForClassNameMutationKey() {
  return ['browser', '/browser/views/for/{className}', 'POST'] as const
}

export function getPostBrowserViewsForClassNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views.for>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views.for>['post']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views.for>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrowserViewsForClassNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views.for(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBrowserViewsForClassName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views.for>['post']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views.for>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBrowserViewsForClassNameMutationOptions<TError, TOnMutateResult>(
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

export function getBrowserViewsViewIdQueryKey(params: Parameters<typeof client.browser.views>[0]) {
  return ['browser', '/browser/views/{viewId}', params] as const
}

export function getBrowserViewsViewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdQueryKey>
  >({
    queryKey: getBrowserViewsViewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrowserViewsViewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrowserViewsViewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdMutationKey() {
  return ['browser', '/browser/views/{viewId}', 'PUT'] as const
}

export function getPutBrowserViewsViewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['put']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBrowserViewsViewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBrowserViewsViewIdMutationKey() {
  return ['browser', '/browser/views/{viewId}', 'DELETE'] as const
}

export function getDeleteBrowserViewsViewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.browser.views>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBrowserViewsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBrowserViewsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.browser.views>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBrowserViewsViewIdMutationOptions<TError, TOnMutateResult>(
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

export function getBrowserViewsViewIdColumnsQueryKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/columns', params] as const
}

export function getBrowserViewsViewIdColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['columns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdColumnsQueryKey>
  >({
    queryKey: getBrowserViewsViewIdColumnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['columns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['columns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdColumnsMutationKey() {
  return ['browser', '/browser/views/{viewId}/columns', 'PUT'] as const
}

export function getPutBrowserViewsViewIdColumnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdColumnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).columns.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBrowserViewsViewIdColumnsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBrowserViewsViewIdColumnsColumnNameMutationKey() {
  return ['browser', '/browser/views/{viewId}/columns/{columnName}', 'DELETE'] as const
}

export function getDeleteBrowserViewsViewIdColumnsColumnNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBrowserViewsViewIdColumnsColumnNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser
        .views(params)
        .columns(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBrowserViewsViewIdColumnsColumnName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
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
  const mutationDefaults = getDeleteBrowserViewsViewIdColumnsColumnNameMutationOptions<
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

export function getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
) {
  return [
    'browser',
    '/browser/views/{viewId}/columns/{columnName}/settings',
    params,
    params2,
  ] as const
}

export function getBrowserViewsViewIdColumnsColumnNameSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey>
  >({
    queryKey: getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .columns(params2)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdColumnsColumnNameSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdColumnsColumnNameSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdColumnsColumnNameSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdColumnsColumnNameSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdColumnsColumnNameSettingsMutationKey() {
  return ['browser', '/browser/views/{viewId}/columns/{columnName}/settings', 'PUT'] as const
}

export function getPutBrowserViewsViewIdColumnsColumnNameSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdColumnsColumnNameSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser
        .views(params)
        .columns(params2)
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdColumnsColumnNameSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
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
  const mutationDefaults = getPutBrowserViewsViewIdColumnsColumnNameSettingsMutationOptions<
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

export function getBrowserViewsViewIdFilterQueryKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/filter', params] as const
}

export function getBrowserViewsViewIdFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['filter']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdFilterQueryKey>
  >({
    queryKey: getBrowserViewsViewIdFilterQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .filter.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdFilterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdFilterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdFilterMutationKey() {
  return ['browser', '/browser/views/{viewId}/filter', 'PUT'] as const
}

export function getPutBrowserViewsViewIdFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).filter.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBrowserViewsViewIdFilterMutationOptions<TError, TOnMutateResult>(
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

export function getPutBrowserViewsViewIdFilterFilterPropertyMutationKey() {
  return ['browser', '/browser/views/{viewId}/filter/{filterProperty}', 'PUT'] as const
}

export function getPutBrowserViewsViewIdFilterFilterPropertyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['filter']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdFilterFilterPropertyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).filter(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdFilterFilterProperty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['filter']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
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
  const mutationDefaults = getPutBrowserViewsViewIdFilterFilterPropertyMutationOptions<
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

export function getBrowserViewsViewIdOrderQueryKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/order', params] as const
}

export function getBrowserViewsViewIdOrderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['order']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdOrderQueryKey>
  >({
    queryKey: getBrowserViewsViewIdOrderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .order.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdOrder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['order']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdOrderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdOrder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['order']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdOrderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdOrderMutationKey() {
  return ['browser', '/browser/views/{viewId}/order', 'PUT'] as const
}

export function getPutBrowserViewsViewIdOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).order.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBrowserViewsViewIdOrderMutationOptions<TError, TOnMutateResult>(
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

export function getBrowserViewsViewIdPermissionsQueryKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/permissions', params] as const
}

export function getBrowserViewsViewIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdPermissionsQueryKey>
  >({
    queryKey: getBrowserViewsViewIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdPermissionsMutationKey() {
  return ['browser', '/browser/views/{viewId}/permissions', 'PUT'] as const
}

export function getPutBrowserViewsViewIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBrowserViewsViewIdPermissionsMutationOptions<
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

export function getBrowserViewsViewIdSettingsQueryKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/settings', params] as const
}

export function getBrowserViewsViewIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdSettingsQueryKey>
  >({
    queryKey: getBrowserViewsViewIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdSettingsMutationKey() {
  return ['browser', '/browser/views/{viewId}/settings', 'PUT'] as const
}

export function getPutBrowserViewsViewIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBrowserViewsViewIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getBrowserViewsViewIdSettingsLocalQueryKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/settings/local', params] as const
}

export function getBrowserViewsViewIdSettingsLocalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrowserViewsViewIdSettingsLocalQueryKey>
  >({
    queryKey: getBrowserViewsViewIdSettingsLocalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browser
        .views(params)
        .settings.local.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrowserViewsViewIdSettingsLocal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdSettingsLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBrowserViewsViewIdSettingsLocalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBrowserViewsViewIdSettingsLocal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrowserViewsViewIdSettingsLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBrowserViewsViewIdSettingsLocalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBrowserViewsViewIdSettingsLocalMutationKey() {
  return ['browser', '/browser/views/{viewId}/settings/local', 'PUT'] as const
}

export function getPutBrowserViewsViewIdSettingsLocalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.browser.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[0]
      options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBrowserViewsViewIdSettingsLocalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.browser.views(params).settings.local.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBrowserViewsViewIdSettingsLocal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.browser.views>['settings']['local']['put']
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
  const mutationDefaults = getPutBrowserViewsViewIdSettingsLocalMutationOptions<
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

export function getCustomersQueryKey(options?: Parameters<typeof client.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers', keyArgs] as const
}

export function getCustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersQueryKey>
  >({
    queryKey: getCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustomersMutationKey() {
  return ['customers', '/customers', 'POST'] as const
}

export function getPostCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.customers.post>[0]
      options?: Parameters<typeof client.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.customers.post>[0]
          options?: Parameters<typeof client.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomersIdsQueryKey(options?: Parameters<typeof client.customers.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/ids', keyArgs] as const
}

export function getCustomersIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.customers.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersIdsQueryKey>
  >({
    queryKey: getCustomersIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersIds<
  TData = Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomersIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomersIds<
  TData = Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomersIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustomersPersonsMutationKey() {
  return ['customers', '/customers/persons', 'POST'] as const
}

export function getPostCustomersPersonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.customers.persons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.customers.persons.post>[0]
      options?: Parameters<typeof client.customers.persons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersPersonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.persons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersPersons<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.customers.persons.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.customers.persons.post>[0]
          options?: Parameters<typeof client.customers.persons.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomersPersonsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCustomersPersonsAccessTokenMutationKey() {
  return ['customers', '/customers/persons/accessToken', 'POST'] as const
}

export function getPostCustomersPersonsAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.customers.persons.accessToken.post>[0]
      options?: Parameters<typeof client.customers.persons.accessToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersPersonsAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.persons.accessToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersPersonsAccessToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.customers.persons.accessToken.post>[0]
          options?: Parameters<typeof client.customers.persons.accessToken.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomersPersonsAccessTokenMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomersPersonsIdsQueryKey(
  options?: Parameters<typeof client.customers.persons.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/persons/ids', keyArgs] as const
}

export function getCustomersPersonsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.customers.persons.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customers.persons.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersPersonsIdsQueryKey>
  >({
    queryKey: getCustomersPersonsIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers.persons.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersPersonsIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.persons.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomersPersonsIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomersPersonsIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.persons.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomersPersonsIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCustomersPersonsPersonIdQueryKey(
  params: Parameters<typeof client.customers.persons>[0],
) {
  return ['customers', '/customers/persons/{personId}', params] as const
}

export function getCustomersPersonsPersonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: Parameters<ReturnType<typeof client.customers.persons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersPersonsPersonIdQueryKey>
  >({
    queryKey: getCustomersPersonsPersonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers
        .persons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersPersonsPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers.persons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersPersonsPersonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersPersonsPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers.persons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersPersonsPersonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersPersonsPersonIdMutationKey() {
  return ['customers', '/customers/persons/{personId}', 'PUT'] as const
}

export function getPutCustomersPersonsPersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers.persons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers.persons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers.persons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersPersonsPersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.persons(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers.persons>['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers.persons>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersPersonsPersonIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCustomersPersonsPersonIdMutationKey() {
  return ['customers', '/customers/persons/{personId}', 'DELETE'] as const
}

export function getDeleteCustomersPersonsPersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers.persons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersPersonsPersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.persons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomersPersonsPersonIdMutationOptions<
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

export function getCustomersPersonsPersonIdContactQueryKey(
  params: Parameters<typeof client.customers.persons>[0],
) {
  return ['customers', '/customers/persons/{personId}/contact', params] as const
}

export function getCustomersPersonsPersonIdContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersPersonsPersonIdContactQueryKey>
  >({
    queryKey: getCustomersPersonsPersonIdContactQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers
        .persons(params)
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersPersonsPersonIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsPersonIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersPersonsPersonIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersPersonsPersonIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsPersonIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersPersonsPersonIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersPersonsPersonIdContactMutationKey() {
  return ['customers', '/customers/persons/{personId}/contact', 'PUT'] as const
}

export function getPutCustomersPersonsPersonIdContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers.persons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersPersonsPersonIdContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.persons(params).contact.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersPersonsPersonIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersPersonsPersonIdContactMutationOptions<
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

export function getCustomersPersonsPersonIdCustomFieldsQueryKey(
  params: Parameters<typeof client.customers.persons>[0],
) {
  return ['customers', '/customers/persons/{personId}/customFields', params] as const
}

export function getCustomersPersonsPersonIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersPersonsPersonIdCustomFieldsQueryKey>
  >({
    queryKey: getCustomersPersonsPersonIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers
        .persons(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersPersonsPersonIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsPersonIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersPersonsPersonIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersPersonsPersonIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersPersonsPersonIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersPersonsPersonIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersPersonsPersonIdCustomFieldsMutationKey() {
  return ['customers', '/customers/persons/{personId}/customFields', 'PUT'] as const
}

export function getPutCustomersPersonsPersonIdCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers.persons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersPersonsPersonIdCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.persons(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersPersonsPersonIdCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.customers.persons>['customFields']['put']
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
  const mutationDefaults = getPutCustomersPersonsPersonIdCustomFieldsMutationOptions<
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

export function getDeleteCustomersPriceListsPriceListIdMutationKey() {
  return ['customers', '/customers/priceLists/{priceListId}', 'DELETE'] as const
}

export function getDeleteCustomersPriceListsPriceListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers.priceLists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersPriceListsPriceListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.priceLists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersPriceListsPriceListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers.priceLists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomersPriceListsPriceListIdMutationOptions<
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

export function getCustomersCustomerIdQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customerId}', params, keyArgs] as const
}

export function getCustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdQueryKey>
  >({
    queryKey: getCustomersCustomerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdMutationKey() {
  return ['customers', '/customers/{customerId}', 'PUT'] as const
}

export function getPutCustomersCustomerIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersCustomerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCustomersCustomerIdMutationKey() {
  return ['customers', '/customers/{customerId}', 'DELETE'] as const
}

export function getDeleteCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getCustomersCustomerIdAddressQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/address', params] as const
}

export function getCustomersCustomerIdAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['address']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdAddressQueryKey>
  >({
    queryKey: getCustomersCustomerIdAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdAddressMutationKey() {
  return ['customers', '/customers/{customerId}/address', 'PUT'] as const
}

export function getPutCustomersCustomerIdAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['address']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['address']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).address.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['address']['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['address']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersCustomerIdAddressMutationOptions<TError, TOnMutateResult>(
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

export function getCustomersCustomerIdCategoriesQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/categories', params] as const
}

export function getCustomersCustomerIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdCategoriesQueryKey>
  >({
    queryKey: getCustomersCustomerIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdCategoriesMutationKey() {
  return ['customers', '/customers/{customerId}/categories', 'PUT'] as const
}

export function getPutCustomersCustomerIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['categories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['categories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['categories']['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['categories']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersCustomerIdCategoriesMutationOptions<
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

export function getCustomersCustomerIdContactQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/contact', params] as const
}

export function getCustomersCustomerIdContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['contact']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdContactQueryKey>
  >({
    queryKey: getCustomersCustomerIdContactQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdContactMutationKey() {
  return ['customers', '/customers/{customerId}/contact', 'PUT'] as const
}

export function getPutCustomersCustomerIdContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['contact']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['contact']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).contact.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['contact']['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['contact']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersCustomerIdContactMutationOptions<TError, TOnMutateResult>(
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

export function getCustomersCustomerIdCorrespondenceAddressQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/correspondenceAddress', params] as const
}

export function getCustomersCustomerIdCorrespondenceAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdCorrespondenceAddressQueryKey>
  >({
    queryKey: getCustomersCustomerIdCorrespondenceAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .correspondenceAddress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdCorrespondenceAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCorrespondenceAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdCorrespondenceAddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdCorrespondenceAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCorrespondenceAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdCorrespondenceAddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdCorrespondenceAddressMutationKey() {
  return ['customers', '/customers/{customerId}/correspondenceAddress', 'PUT'] as const
}

export function getPutCustomersCustomerIdCorrespondenceAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdCorrespondenceAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .correspondenceAddress.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdCorrespondenceAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.customers>['correspondenceAddress']['put']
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
  const mutationDefaults = getPutCustomersCustomerIdCorrespondenceAddressMutationOptions<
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

export function getCustomersCustomerIdCustomFieldsQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/customFields', params] as const
}

export function getCustomersCustomerIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdCustomFieldsQueryKey>
  >({
    queryKey: getCustomersCustomerIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdCustomFieldsMutationKey() {
  return ['customers', '/customers/{customerId}/customFields', 'PUT'] as const
}

export function getPutCustomersCustomerIdCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersCustomerIdCustomFieldsMutationOptions<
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

export function getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
) {
  return [
    'customers',
    '/customers/{customerId}/customFields/{customFieldKey}',
    params,
    params2,
  ] as const
}

export function getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey>
  >({
    queryKey: getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .customFields(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdCustomFieldsCustomFieldKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdCustomFieldsCustomFieldKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdCustomFieldsCustomFieldKeyMutationKey() {
  return ['customers', '/customers/{customerId}/customFields/{customFieldKey}', 'PUT'] as const
}

export function getPutCustomersCustomerIdCustomFieldsCustomFieldKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdCustomFieldsCustomFieldKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .customFields(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdCustomFieldsCustomFieldKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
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
  const mutationDefaults = getPutCustomersCustomerIdCustomFieldsCustomFieldKeyMutationOptions<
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

export function getCustomersCustomerIdIndustriesQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/industries', params] as const
}

export function getCustomersCustomerIdIndustriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['industries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdIndustriesQueryKey>
  >({
    queryKey: getCustomersCustomerIdIndustriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .industries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersCustomerIdIndustries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdIndustriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['industries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersCustomerIdIndustriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersCustomerIdIndustries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersCustomerIdIndustriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['industries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersCustomerIdIndustriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersCustomerIdIndustriesMutationKey() {
  return ['customers', '/customers/{customerId}/industries', 'PUT'] as const
}

export function getPutCustomersCustomerIdIndustriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['industries']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['industries']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersCustomerIdIndustriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).industries.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerIdIndustries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['industries']['put']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['industries']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersCustomerIdIndustriesMutationOptions<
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

export function getDictionariesActiveQueryKey() {
  return ['dictionaries', '/dictionaries/active'] as const
}

export function getDictionariesActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dictionaries.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.active.get>>['error'], null>,
>(options?: Parameters<typeof client.dictionaries.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dictionaries.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDictionariesActiveQueryKey>
  >({
    queryKey: getDictionariesActiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dictionaries.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDictionariesActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.dictionaries.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dictionaries.active.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dictionaries.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDictionariesActiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDictionariesActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.dictionaries.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dictionaries.active.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dictionaries.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDictionariesActiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDictionariesAllQueryKey() {
  return ['dictionaries', '/dictionaries/all'] as const
}

export function getDictionariesAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.all.get>>['error'], null>,
>(options?: Parameters<typeof client.dictionaries.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDictionariesAllQueryKey>
  >({
    queryKey: getDictionariesAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dictionaries.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDictionariesAll<
  TData = Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dictionaries.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDictionariesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDictionariesAll<
  TData = Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dictionaries.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDictionariesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDictionariesCurrencyIsoCodeExchangeRateQueryKey(
  params: Parameters<typeof client.dictionaries.currency>[0],
) {
  return ['dictionaries', '/dictionaries/currency/{isoCode}/exchangeRate', params] as const
}

export function getDictionariesCurrencyIsoCodeExchangeRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDictionariesCurrencyIsoCodeExchangeRateQueryKey>
  >({
    queryKey: getDictionariesCurrencyIsoCodeExchangeRateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dictionaries
        .currency(params)
        .exchangeRate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDictionariesCurrencyIsoCodeExchangeRate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesCurrencyIsoCodeExchangeRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDictionariesCurrencyIsoCodeExchangeRateQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDictionariesCurrencyIsoCodeExchangeRate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesCurrencyIsoCodeExchangeRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDictionariesCurrencyIsoCodeExchangeRateQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDictionariesCurrencyIsoCodeExchangeRateMutationKey() {
  return ['dictionaries', '/dictionaries/currency/{isoCode}/exchangeRate', 'POST'] as const
}

export function getPostDictionariesCurrencyIsoCodeExchangeRateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dictionaries.currency>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDictionariesCurrencyIsoCodeExchangeRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dictionaries
        .currency(params)
        .exchangeRate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDictionariesCurrencyIsoCodeExchangeRate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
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
  const mutationDefaults = getPostDictionariesCurrencyIsoCodeExchangeRateMutationOptions<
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

export function getDictionariesTypeActiveQueryKey(
  params: Parameters<typeof client.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dictionaries', '/dictionaries/{type}/active', params, keyArgs] as const
}

export function getDictionariesTypeActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDictionariesTypeActiveQueryKey>
  >({
    queryKey: getDictionariesTypeActiveQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dictionaries(params)
        .active.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDictionariesTypeActive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesTypeActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDictionariesTypeActiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDictionariesTypeActive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesTypeActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDictionariesTypeActiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDictionariesTypeAllQueryKey(
  params: Parameters<typeof client.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dictionaries', '/dictionaries/{type}/all', params, keyArgs] as const
}

export function getDictionariesTypeAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDictionariesTypeAllQueryKey>
  >({
    queryKey: getDictionariesTypeAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dictionaries(params)
        .all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDictionariesTypeAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesTypeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDictionariesTypeAllQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDictionariesTypeAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesTypeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDictionariesTypeAllQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDictionariesTypeIdQueryKey(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
) {
  return ['dictionaries', '/dictionaries/{type}/{id}', params, params2] as const
}

export function getDictionariesTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dictionaries>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDictionariesTypeIdQueryKey>
  >({
    queryKey: getDictionariesTypeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dictionaries(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDictionariesTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dictionaries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDictionariesTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDictionariesTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDictionariesTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dictionaries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDictionariesTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.post>[0]
          options?: Parameters<typeof client.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobsJobIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function getJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdQueryKey>
  >({
    queryKey: getJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutJobsJobIdDatesMutationKey() {
  return ['jobs', '/jobs/{jobId}/dates', 'PUT'] as const
}

export function getPutJobsJobIdDatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsJobIdDatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).dates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsJobIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsJobIdDatesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobsJobIdFilesQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}/files', params] as const
}

export function getJobsJobIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdFilesQueryKey>
  >({
    queryKey: getJobsJobIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJobsJobIdFilesOutputMutationKey() {
  return ['jobs', '/jobs/{jobId}/files/output', 'POST'] as const
}

export function getPostJobsJobIdFilesOutputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsJobIdFilesOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).files.output.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsJobIdFilesOutput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsJobIdFilesOutputMutationOptions<TError, TOnMutateResult>(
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

export function getJobsJobIdFilesFileIdQueryKey(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
) {
  return ['jobs', '/jobs/{jobId}/files/{fileId}', params, params2] as const
}

export function getJobsJobIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdFilesFileIdQueryKey>
  >({
    queryKey: getJobsJobIdFilesFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobsJobIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobsJobIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobsJobIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutJobsJobIdInstructionsMutationKey() {
  return ['jobs', '/jobs/{jobId}/instructions', 'PUT'] as const
}

export function getPutJobsJobIdInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsJobIdInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).instructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsJobIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsJobIdInstructionsMutationOptions<TError, TOnMutateResult>(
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

export function getPutJobsJobIdStatusMutationKey() {
  return ['jobs', '/jobs/{jobId}/status', 'PUT'] as const
}

export function getPutJobsJobIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsJobIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsJobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsJobIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutJobsJobIdVendorMutationKey() {
  return ['jobs', '/jobs/{jobId}/vendor', 'PUT'] as const
}

export function getPutJobsJobIdVendorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsJobIdVendorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).vendor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsJobIdVendor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsJobIdVendorMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLicenseQueryKey() {
  return ['license', '/license'] as const
}

export function getLicenseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(options?: Parameters<typeof client.license.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicenseQueryKey>
  >({
    queryKey: getLicenseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLicense<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicense<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLicenseRefreshMutationKey() {
  return ['license', '/license/refresh', 'POST'] as const
}

export function getPostLicenseRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.license.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.license.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.license.refresh.post>[0]
      options?: Parameters<typeof client.license.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.license.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLicenseRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.license.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.license.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.license.refresh.post>[0]
          options?: Parameters<typeof client.license.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMacrosMacroIdRunMutationKey() {
  return ['macros', '/macros/{macroId}/run', 'POST'] as const
}

export function getPostMacrosMacroIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.macros>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.macros>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.macros>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMacrosMacroIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macros(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMacrosMacroIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.macros>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.macros>['run']['post']>[0]
          options?: Parameters<ReturnType<typeof client.macros>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMacrosMacroIdRunMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsFilesFileIdDownloadQueryKey(
  params: Parameters<typeof client.projects.files>[0],
) {
  return ['projects', '/projects/files/{fileId}/download', params] as const
}

export function getProjectsFilesFileIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects.files>[0],
  options?: Parameters<ReturnType<typeof client.projects.files>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsFilesFileIdDownloadQueryKey>
  >({
    queryKey: getProjectsFilesFileIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects
        .files(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsFilesFileIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsFilesFileIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects.files>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsFilesFileIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsFilesFileIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsFilesFileIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects.files>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsFilesFileIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdsQueryKey(options?: Parameters<typeof client.projects.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/ids', keyArgs] as const
}

export function getProjectsIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdsQueryKey>
  >({
    queryKey: getProjectsIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIds<
  TData = Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIds<
  TData = Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}', params, keyArgs] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdContactsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/contacts', params] as const
}

export function getProjectsProjectIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdContactsQueryKey>
  >({
    queryKey: getProjectsProjectIdContactsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdContactsMutationKey() {
  return ['projects', '/projects/{projectId}/contacts', 'PUT'] as const
}

export function getPutProjectsProjectIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).contacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectIdContactsMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdCustomFieldsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/customFields', params] as const
}

export function getProjectsProjectIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdCustomFieldsQueryKey>
  >({
    queryKey: getProjectsProjectIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdCustomFieldsMutationKey() {
  return ['projects', '/projects/{projectId}/customFields', 'PUT'] as const
}

export function getPutProjectsProjectIdCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectIdCustomFieldsMutationOptions<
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

export function getProjectsProjectIdDatesQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/dates', params] as const
}

export function getProjectsProjectIdDatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['dates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDatesQueryKey>
  >({
    queryKey: getProjectsProjectIdDatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdDatesMutationKey() {
  return ['projects', '/projects/{projectId}/dates', 'PUT'] as const
}

export function getPutProjectsProjectIdDatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['dates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['dates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdDatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).dates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['dates']['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['dates']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectIdDatesMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdFinanceQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/finance', params] as const
}

export function getProjectsProjectIdFinanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['finance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdFinanceQueryKey>
  >({
    queryKey: getProjectsProjectIdFinanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdFinancePayablesMutationKey() {
  return ['projects', '/projects/{projectId}/finance/payables', 'POST'] as const
}

export function getPostProjectsProjectIdFinancePayablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdFinancePayablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).finance.payables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdFinancePayables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdFinancePayablesMutationOptions<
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

export function getPutProjectsProjectIdFinancePayablesPayableIdMutationKey() {
  return ['projects', '/projects/{projectId}/finance/payables/{payableId}', 'PUT'] as const
}

export function getPutProjectsProjectIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .finance.payables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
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
  const mutationDefaults = getPutProjectsProjectIdFinancePayablesPayableIdMutationOptions<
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

export function getDeleteProjectsProjectIdFinancePayablesPayableIdMutationKey() {
  return ['projects', '/projects/{projectId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .finance.payables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdFinancePayablesPayableIdMutationOptions<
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

export function getPostProjectsProjectIdFinanceReceivablesMutationKey() {
  return ['projects', '/projects/{projectId}/finance/receivables', 'POST'] as const
}

export function getPostProjectsProjectIdFinanceReceivablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['finance']['receivables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['finance']['receivables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdFinanceReceivablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).finance.receivables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['finance']['receivables']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['finance']['receivables']['post']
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
  const mutationDefaults = getPostProjectsProjectIdFinanceReceivablesMutationOptions<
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

export function getPutProjectsProjectIdFinanceReceivablesReceivableIdMutationKey() {
  return ['projects', '/projects/{projectId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function getPutProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .finance.receivables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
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
  const mutationDefaults = getPutProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getDeleteProjectsProjectIdFinanceReceivablesReceivableIdMutationKey() {
  return ['projects', '/projects/{projectId}/finance/receivables/{receivableId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .finance.receivables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getProjectsProjectIdInstructionsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/instructions', params] as const
}

export function getProjectsProjectIdInstructionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['instructions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdInstructionsQueryKey>
  >({
    queryKey: getProjectsProjectIdInstructionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .instructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['instructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['instructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdInstructionsMutationKey() {
  return ['projects', '/projects/{projectId}/instructions', 'PUT'] as const
}

export function getPutProjectsProjectIdInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).instructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectIdInstructionsMutationOptions<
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

export function getPostProjectsProjectIdLanguageCombinationsMutationKey() {
  return ['projects', '/projects/{projectId}/languageCombinations', 'POST'] as const
}

export function getPostProjectsProjectIdLanguageCombinationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdLanguageCombinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).languageCombinations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdLanguageCombinations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['languageCombinations']['post']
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
  const mutationDefaults = getPostProjectsProjectIdLanguageCombinationsMutationOptions<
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

export function getPostProjectsProjectIdTasksMutationKey() {
  return ['projects', '/projects/{projectId}/tasks', 'POST'] as const
}

export function getPostProjectsProjectIdTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdTasksMutationOptions<TError, TOnMutateResult>(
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

export function getProvidersIdsQueryKey(options?: Parameters<typeof client.providers.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/ids', keyArgs] as const
}

export function getProvidersIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdsQueryKey>
  >({
    queryKey: getProvidersIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIds<
  TData = Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProvidersIds<
  TData = Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersPersonsIdsQueryKey(
  options?: Parameters<typeof client.providers.persons.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/persons/ids', keyArgs] as const
}

export function getProvidersPersonsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.persons.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.persons.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.persons.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersPersonsIdsQueryKey>
  >({
    queryKey: getProvidersPersonsIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.persons.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersPersonsIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.persons.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.persons.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersPersonsIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProvidersPersonsIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.persons.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.persons.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersPersonsIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersPersonsPersonIdQueryKey(
  params: Parameters<typeof client.providers.persons>[0],
) {
  return ['providers', '/providers/persons/{personId}', params] as const
}

export function getProvidersPersonsPersonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: Parameters<ReturnType<typeof client.providers.persons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersPersonsPersonIdQueryKey>
  >({
    queryKey: getProvidersPersonsPersonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers
        .persons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersPersonsPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers.persons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersPersonsPersonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersPersonsPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers.persons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersPersonsPersonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProvidersPersonsPersonIdMutationKey() {
  return ['providers', '/providers/persons/{personId}', 'DELETE'] as const
}

export function getDeleteProvidersPersonsPersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providers.persons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProvidersPersonsPersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providers.persons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProvidersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProvidersPersonsPersonIdMutationOptions<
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

export function getProvidersPersonsPersonIdContactQueryKey(
  params: Parameters<typeof client.providers.persons>[0],
) {
  return ['providers', '/providers/persons/{personId}/contact', params] as const
}

export function getProvidersPersonsPersonIdContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: Parameters<ReturnType<typeof client.providers.persons>['contact']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersPersonsPersonIdContactQueryKey>
  >({
    queryKey: getProvidersPersonsPersonIdContactQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers
        .persons(params)
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersPersonsPersonIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsPersonIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers.persons>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersPersonsPersonIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersPersonsPersonIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsPersonIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers.persons>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersPersonsPersonIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersPersonsPersonIdCustomFieldsQueryKey(
  params: Parameters<typeof client.providers.persons>[0],
) {
  return ['providers', '/providers/persons/{personId}/customFields', params] as const
}

export function getProvidersPersonsPersonIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: Parameters<ReturnType<typeof client.providers.persons>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersPersonsPersonIdCustomFieldsQueryKey>
  >({
    queryKey: getProvidersPersonsPersonIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers
        .persons(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersPersonsPersonIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsPersonIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers.persons>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersPersonsPersonIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersPersonsPersonIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersPersonsPersonIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers.persons>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersPersonsPersonIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProvidersPersonsPersonIdNotificationInvitationMutationKey() {
  return ['providers', '/providers/persons/{personId}/notification/invitation', 'POST'] as const
}

export function getPostProvidersPersonsPersonIdNotificationInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['notification']['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providers.persons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvidersPersonsPersonIdNotificationInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providers
        .persons(params)
        .notification.invitation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProvidersPersonsPersonIdNotificationInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['notification']['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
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
  const mutationDefaults = getPostProvidersPersonsPersonIdNotificationInvitationMutationOptions<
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

export function getDeleteProvidersPriceListsPriceListIdMutationKey() {
  return ['providers', '/providers/priceLists/{priceListId}', 'DELETE'] as const
}

export function getDeleteProvidersPriceListsPriceListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providers.priceLists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProvidersPriceListsPriceListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providers.priceLists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProvidersPriceListsPriceListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providers.priceLists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProvidersPriceListsPriceListIdMutationOptions<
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

export function getProvidersProviderIdQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{providerId}', params, keyArgs] as const
}

export function getProvidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdQueryKey>
  >({
    queryKey: getProvidersProviderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProvidersProviderIdMutationKey() {
  return ['providers', '/providers/{providerId}', 'DELETE'] as const
}

export function getDeleteProvidersProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProvidersProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.providers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.providers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProvidersProviderIdMutationOptions<TError, TOnMutateResult>(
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

export function getProvidersProviderIdAddressQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/address', params] as const
}

export function getProvidersProviderIdAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['address']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdAddressQueryKey>
  >({
    queryKey: getProvidersProviderIdAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersProviderIdCompetenciesQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/competencies', params] as const
}

export function getProvidersProviderIdCompetenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['competencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdCompetenciesQueryKey>
  >({
    queryKey: getProvidersProviderIdCompetenciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .competencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderIdCompetencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdCompetenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['competencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdCompetenciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderIdCompetencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdCompetenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['competencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdCompetenciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersProviderIdContactQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/contact', params] as const
}

export function getProvidersProviderIdContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['contact']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdContactQueryKey>
  >({
    queryKey: getProvidersProviderIdContactQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersProviderIdCorrespondenceAddressQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/correspondenceAddress', params] as const
}

export function getProvidersProviderIdCorrespondenceAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['correspondenceAddress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdCorrespondenceAddressQueryKey>
  >({
    queryKey: getProvidersProviderIdCorrespondenceAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .correspondenceAddress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderIdCorrespondenceAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdCorrespondenceAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['correspondenceAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdCorrespondenceAddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderIdCorrespondenceAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdCorrespondenceAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['correspondenceAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdCorrespondenceAddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersProviderIdCustomFieldsQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/customFields', params] as const
}

export function getProvidersProviderIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdCustomFieldsQueryKey>
  >({
    queryKey: getProvidersProviderIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProvidersProviderIdNotificationInvitationMutationKey() {
  return ['providers', '/providers/{providerId}/notification/invitation', 'POST'] as const
}

export function getPostProvidersProviderIdNotificationInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.providers>['notification']['invitation']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.providers>['notification']['invitation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvidersProviderIdNotificationInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .providers(params)
        .notification.invitation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProvidersProviderIdNotificationInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.providers>['notification']['invitation']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.providers>['notification']['invitation']['post']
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
  const mutationDefaults = getPostProvidersProviderIdNotificationInvitationMutationOptions<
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

export function getQuotesIdsQueryKey(options?: Parameters<typeof client.quotes.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/ids', keyArgs] as const
}

export function getQuotesIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.quotes.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesIdsQueryKey>
  >({
    queryKey: getQuotesIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotes.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesIds<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotes.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotesIds<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotes.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuotesQuoteIdQueryKey(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/{quoteId}', params, keyArgs] as const
}

export function getQuotesQuoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIdQueryKey>
  >({
    queryKey: getQuotesQuoteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesQuoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesQuoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteQuotesQuoteIdMutationKey() {
  return ['quotes', '/quotes/{quoteId}', 'DELETE'] as const
}

export function getDeleteQuotesQuoteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quotes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuotesQuoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.quotes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteQuotesQuoteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuotesQuoteIdConfirmationSendMutationKey() {
  return ['quotes', '/quotes/{quoteId}/confirmation/send', 'POST'] as const
}

export function getPostQuotesQuoteIdConfirmationSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIdConfirmationSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).confirmation.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteIdConfirmationSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIdConfirmationSendMutationOptions<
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

export function getQuotesQuoteIdCustomFieldsQueryKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/customFields', params] as const
}

export function getQuotesQuoteIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIdCustomFieldsQueryKey>
  >({
    queryKey: getQuotesQuoteIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesQuoteIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuotesQuoteIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutQuotesQuoteIdCustomFieldsMutationKey() {
  return ['quotes', '/quotes/{quoteId}/customFields', 'PUT'] as const
}

export function getPutQuotesQuoteIdCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesQuoteIdCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuotesQuoteIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuotesQuoteIdCustomFieldsMutationOptions<TError, TOnMutateResult>(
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

export function getQuotesQuoteIdDatesQueryKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/dates', params] as const
}

export function getQuotesQuoteIdDatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIdDatesQueryKey>
  >({
    queryKey: getQuotesQuoteIdDatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesQuoteIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesQuoteIdDatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesQuoteIdDatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuotesQuoteIdFinanceQueryKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/finance', params] as const
}

export function getQuotesQuoteIdFinanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['finance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIdFinanceQueryKey>
  >({
    queryKey: getQuotesQuoteIdFinanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesQuoteIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuotesQuoteIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostQuotesQuoteIdFinancePayablesMutationKey() {
  return ['quotes', '/quotes/{quoteId}/finance/payables', 'POST'] as const
}

export function getPostQuotesQuoteIdFinancePayablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIdFinancePayablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).finance.payables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteIdFinancePayables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIdFinancePayablesMutationOptions<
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

export function getPutQuotesQuoteIdFinancePayablesPayableIdMutationKey() {
  return ['quotes', '/quotes/{quoteId}/finance/payables/{payableId}', 'PUT'] as const
}

export function getPutQuotesQuoteIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesQuoteIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .quotes(params)
        .finance.payables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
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
  const mutationDefaults = getPutQuotesQuoteIdFinancePayablesPayableIdMutationOptions<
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

export function getDeleteQuotesQuoteIdFinancePayablesPayableIdMutationKey() {
  return ['quotes', '/quotes/{quoteId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function getDeleteQuotesQuoteIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuotesQuoteIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .quotes(params)
        .finance.payables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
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
  const mutationDefaults = getDeleteQuotesQuoteIdFinancePayablesPayableIdMutationOptions<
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

export function getPostQuotesQuoteIdFinanceReceivablesMutationKey() {
  return ['quotes', '/quotes/{quoteId}/finance/receivables', 'POST'] as const
}

export function getPostQuotesQuoteIdFinanceReceivablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIdFinanceReceivablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).finance.receivables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.quotes>['finance']['receivables']['post']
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
  const mutationDefaults = getPostQuotesQuoteIdFinanceReceivablesMutationOptions<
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

export function getPutQuotesQuoteIdFinanceReceivablesReceivableIdMutationKey() {
  return ['quotes', '/quotes/{quoteId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function getPutQuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesQuoteIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .quotes(params)
        .finance.receivables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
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
  const mutationDefaults = getPutQuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getDeleteQuotesQuoteIdFinanceReceivablesReceivableIdMutationKey() {
  return ['quotes', '/quotes/{quoteId}/finance/receivables/{receivableId}', 'DELETE'] as const
}

export function getDeleteQuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuotesQuoteIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .quotes(params)
        .finance.receivables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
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
  const mutationDefaults = getDeleteQuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getQuotesQuoteIdInstructionsQueryKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/instructions', params] as const
}

export function getQuotesQuoteIdInstructionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['instructions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQuoteIdInstructionsQueryKey>
  >({
    queryKey: getQuotesQuoteIdInstructionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .instructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesQuoteIdInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['instructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuotesQuoteIdInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesQuoteIdInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQuoteIdInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['instructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuotesQuoteIdInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutQuotesQuoteIdInstructionsMutationKey() {
  return ['quotes', '/quotes/{quoteId}/instructions', 'PUT'] as const
}

export function getPutQuotesQuoteIdInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotesQuoteIdInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).instructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuotesQuoteIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuotesQuoteIdInstructionsMutationOptions<TError, TOnMutateResult>(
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

export function getPostQuotesQuoteIdLanguageCombinationsMutationKey() {
  return ['quotes', '/quotes/{quoteId}/languageCombinations', 'POST'] as const
}

export function getPostQuotesQuoteIdLanguageCombinationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIdLanguageCombinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).languageCombinations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteIdLanguageCombinations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIdLanguageCombinationsMutationOptions<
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

export function getPostQuotesQuoteIdStartMutationKey() {
  return ['quotes', '/quotes/{quoteId}/start', 'POST'] as const
}

export function getPostQuotesQuoteIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIdStartMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuotesQuoteIdTasksMutationKey() {
  return ['quotes', '/quotes/{quoteId}/tasks', 'POST'] as const
}

export function getPostQuotesQuoteIdTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotesQuoteIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotes(params).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotesQuoteIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotesQuoteIdTasksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsExportXmlMutationKey() {
  return ['reports', '/reports/export/xml', 'POST'] as const
}

export function getPostReportsExportXmlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.export.xml.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.export.xml.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.export.xml.post>[0]
      options?: Parameters<typeof client.reports.export.xml.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsExportXmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.export.xml.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsExportXml<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.export.xml.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.reports.export.xml.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.reports.export.xml.post>[0]
          options?: Parameters<typeof client.reports.export.xml.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsExportXmlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsImportXmlMutationKey() {
  return ['reports', '/reports/import/xml', 'POST'] as const
}

export function getPostReportsImportXmlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.import.xml.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.import.xml.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.import.xml.post>[0]
      options?: Parameters<typeof client.reports.import.xml.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsImportXmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.import.xml.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsImportXml<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.import.xml.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.reports.import.xml.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.reports.import.xml.post>[0]
          options?: Parameters<typeof client.reports.import.xml.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsImportXmlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReportsReportIdMutationKey() {
  return ['reports', '/reports/{reportId}', 'DELETE'] as const
}

export function getDeleteReportsReportIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportsReportIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsReportIdDuplicateMutationKey() {
  return ['reports', '/reports/{reportId}/duplicate', 'POST'] as const
}

export function getPostReportsReportIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsReportIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports(params).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsReportIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsReportIdDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getPutReportsReportIdPreferredMutationKey() {
  return ['reports', '/reports/{reportId}/preferred', 'PUT'] as const
}

export function getPutReportsReportIdPreferredMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[0]
      options?: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReportsReportIdPreferredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports(params).preferred.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReportsReportIdPreferred<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[0]
          options?: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReportsReportIdPreferredMutationOptions<TError, TOnMutateResult>(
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

export function getReportsReportIdResultCsvQueryKey(params: Parameters<typeof client.reports>[0]) {
  return ['reports', '/reports/{reportId}/result/csv', params] as const
}

export function getReportsReportIdResultCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['result']['csv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIdResultCsvQueryKey>
  >({
    queryKey: getReportsReportIdResultCsvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .result.csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportsReportIdResultCsv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdResultCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['result']['csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportsReportIdResultCsvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsReportIdResultCsv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdResultCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['result']['csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportsReportIdResultCsvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportsReportIdResultPrinterFriendlyQueryKey(
  params: Parameters<typeof client.reports>[0],
) {
  return ['reports', '/reports/{reportId}/result/printerFriendly', params] as const
}

export function getReportsReportIdResultPrinterFriendlyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIdResultPrinterFriendlyQueryKey>
  >({
    queryKey: getReportsReportIdResultPrinterFriendlyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .result.printerFriendly.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportsReportIdResultPrinterFriendly<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdResultPrinterFriendlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportsReportIdResultPrinterFriendlyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsReportIdResultPrinterFriendly<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdResultPrinterFriendlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportsReportIdResultPrinterFriendlyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServicesActiveQueryKey(
  options?: Parameters<typeof client.services.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/active', keyArgs] as const
}

export function getServicesActiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.active.get>>['error'], null>,
>(options?: Parameters<typeof client.services.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesActiveQueryKey>
  >({
    queryKey: getServicesActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServicesActive<
  TData = Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServicesActiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServicesActive<
  TData = Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServicesActiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServicesAllQueryKey(options?: Parameters<typeof client.services.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/all', keyArgs] as const
}

export function getServicesAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.all.get>>['error'], null>,
>(options?: Parameters<typeof client.services.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesAllQueryKey>
  >({
    queryKey: getServicesAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServicesAll<
  TData = Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServicesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServicesAll<
  TData = Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServicesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionQueryKey() {
  return ['subscription', '/subscription'] as const
}

export function getSubscriptionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionQueryKey>
  >({
    queryKey: getSubscriptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSubscriptionMutationKey() {
  return ['subscription', '/subscription', 'POST'] as const
}

export function getPostSubscriptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscription.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscription.post>[0]
      options?: Parameters<typeof client.subscription.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subscription.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subscription.post>[0]
          options?: Parameters<typeof client.subscription.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubscriptionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionSupportsQueryKey() {
  return ['subscription', '/subscription/supports'] as const
}

export function getSubscriptionSupportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.supports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.supports.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription.supports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscription.supports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionSupportsQueryKey>
  >({
    queryKey: getSubscriptionSupportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription.supports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionSupports<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.supports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.supports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscription.supports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionSupportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.supports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionSupportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionSupports<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.supports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.supports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscription.supports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionSupportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.supports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionSupportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSubscriptionSubscriptionIdMutationKey() {
  return ['subscription', '/subscription/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteSubscriptionSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscription>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscription>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscription>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscription(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscription>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subscription>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subscription>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubscriptionSubscriptionIdMutationOptions<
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

export function getDeleteTasksTaskIdMutationKey() {
  return ['tasks', '/tasks/{taskId}', 'DELETE'] as const
}

export function getDeleteTasksTaskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutTasksTaskIdClientTaskPONumberMutationKey() {
  return ['tasks', '/tasks/{taskId}/clientTaskPONumber', 'PUT'] as const
}

export function getPutTasksTaskIdClientTaskPONumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdClientTaskPONumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).clientTaskPONumber.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskIdClientTaskPONumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdClientTaskPONumberMutationOptions<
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

export function getTasksTaskIdContactsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/contacts', params] as const
}

export function getTasksTaskIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdContactsQueryKey>
  >({
    queryKey: getTasksTaskIdContactsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTasksTaskIdContactsMutationKey() {
  return ['tasks', '/tasks/{taskId}/contacts', 'PUT'] as const
}

export function getPutTasksTaskIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).contacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdContactsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIdCustomFieldsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/customFields', params] as const
}

export function getTasksTaskIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdCustomFieldsQueryKey>
  >({
    queryKey: getTasksTaskIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTasksTaskIdCustomFieldsMutationKey() {
  return ['tasks', '/tasks/{taskId}/customFields', 'PUT'] as const
}

export function getPutTasksTaskIdCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdCustomFieldsMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskIdDatesQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/dates', params] as const
}

export function getTasksTaskIdDatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdDatesQueryKey>
  >({
    queryKey: getTasksTaskIdDatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIdDatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIdDatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTasksTaskIdDatesMutationKey() {
  return ['tasks', '/tasks/{taskId}/dates', 'PUT'] as const
}

export function getPutTasksTaskIdDatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdDatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).dates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdDatesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIdFilesQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/files', params] as const
}

export function getTasksTaskIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdFilesQueryKey>
  >({
    queryKey: getTasksTaskIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIdFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIdFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksTaskIdFilesInputMutationKey() {
  return ['tasks', '/tasks/{taskId}/files/input', 'POST'] as const
}

export function getPostTasksTaskIdFilesInputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIdFilesInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).files.input.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIdFilesInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIdFilesInputMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskIdInstructionsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/instructions', params] as const
}

export function getTasksTaskIdInstructionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['instructions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdInstructionsQueryKey>
  >({
    queryKey: getTasksTaskIdInstructionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .instructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIdInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['instructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIdInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['instructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIdInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTasksTaskIdInstructionsMutationKey() {
  return ['tasks', '/tasks/{taskId}/instructions', 'PUT'] as const
}

export function getPutTasksTaskIdInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).instructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdInstructionsMutationOptions<TError, TOnMutateResult>(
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

export function getPutTasksTaskIdNameMutationKey() {
  return ['tasks', '/tasks/{taskId}/name', 'PUT'] as const
}

export function getPutTasksTaskIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['name']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['name']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIdProgressQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/progress', params] as const
}

export function getTasksTaskIdProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['progress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdProgressQueryKey>
  >({
    queryKey: getTasksTaskIdProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIdProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIdProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTasksTaskIdStartMutationKey() {
  return ['tasks', '/tasks/{taskId}/start', 'POST'] as const
}

export function getPostTasksTaskIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIdStartMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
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
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersMeTimeZoneQueryKey() {
  return ['users', '/users/me/timeZone'] as const
}

export function getUsersMeTimeZoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.timeZone.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.timeZone.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.timeZone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeTimeZoneQueryKey>
  >({
    queryKey: getUsersMeTimeZoneQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.timeZone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeTimeZone<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.timeZone.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.timeZone.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeTimeZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.timeZone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeTimeZoneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeTimeZone<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.timeZone.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.timeZone.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeTimeZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.timeZone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeTimeZoneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'PUT'] as const
}

export function getPutUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdCustomFieldsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/customFields', params] as const
}

export function getUsersUserIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCustomFieldsQueryKey>
  >({
    queryKey: getUsersUserIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersUserIdCustomFieldsMutationKey() {
  return ['users', '/users/{userId}/customFields', 'PUT'] as const
}

export function getPutUsersUserIdCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdCustomFieldsMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdCustomFieldsCustomFieldKeyQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
) {
  return ['users', '/users/{userId}/customFields/{customFieldKey}', params, params2] as const
}

export function getUsersUserIdCustomFieldsCustomFieldKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCustomFieldsCustomFieldKeyQueryKey>
  >({
    queryKey: getUsersUserIdCustomFieldsCustomFieldKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .customFields(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdCustomFieldsCustomFieldKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdCustomFieldsCustomFieldKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdCustomFieldsCustomFieldKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdCustomFieldsCustomFieldKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdCustomFieldsCustomFieldKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdCustomFieldsCustomFieldKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersUserIdCustomFieldsCustomFieldKeyMutationKey() {
  return ['users', '/users/{userId}/customFields/{customFieldKey}', 'PUT'] as const
}

export function getPutUsersUserIdCustomFieldsCustomFieldKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdCustomFieldsCustomFieldKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).customFields(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdCustomFieldsCustomFieldKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['customFields']>['put']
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
  const mutationDefaults = getPutUsersUserIdCustomFieldsCustomFieldKeyMutationOptions<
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

export function getPutUsersUserIdPasswordMutationKey() {
  return ['users', '/users/{userId}/password', 'PUT'] as const
}

export function getPutUsersUserIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdPasswordMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2JobsForExternalIdQueryKey(
  options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/jobs/for-external-id', keyArgs] as const
}

export function getV2JobsForExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2JobsForExternalIdQueryKey>
  >({
    queryKey: getV2JobsForExternalIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.jobs['for-external-id'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2JobsForExternalId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsForExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2JobsForExternalIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2JobsForExternalId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsForExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2JobsForExternalIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2JobsJobIdQueryKey(params: Parameters<typeof client.v2.jobs>[0]) {
  return ['v2', '/v2/jobs/{jobId}', params] as const
}

export function getV2JobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2JobsJobIdQueryKey>
  >({
    queryKey: getV2JobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2JobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2JobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2JobsJobIdDatesMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/dates', 'PUT'] as const
}

export function getPutV2JobsJobIdDatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdDatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).dates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2JobsJobIdDatesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2JobsJobIdFilesAddExternalLinkMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/addExternalLink', 'POST'] as const
}

export function getPostV2JobsJobIdFilesAddExternalLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2JobsJobIdFilesAddExternalLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).files.addExternalLink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2JobsJobIdFilesAddExternalLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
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
  const mutationDefaults = getPostV2JobsJobIdFilesAddExternalLinkMutationOptions<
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

export function getV2JobsJobIdFilesDeliveredQueryKey(params: Parameters<typeof client.v2.jobs>[0]) {
  return ['v2', '/v2/jobs/{jobId}/files/delivered', params] as const
}

export function getV2JobsJobIdFilesDeliveredQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2JobsJobIdFilesDeliveredQueryKey>
  >({
    queryKey: getV2JobsJobIdFilesDeliveredQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.delivered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2JobsJobIdFilesDelivered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdFilesDeliveredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2JobsJobIdFilesDeliveredQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2JobsJobIdFilesDelivered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdFilesDeliveredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2JobsJobIdFilesDeliveredQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2JobsJobIdFilesDeliveredAddMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/delivered/add', 'PUT'] as const
}

export function getPutV2JobsJobIdFilesDeliveredAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdFilesDeliveredAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).files.delivered.add.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdFilesDeliveredAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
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
  const mutationDefaults = getPutV2JobsJobIdFilesDeliveredAddMutationOptions<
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

export function getPostV2JobsJobIdFilesDeliveredAddLinkMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/delivered/addLink', 'POST'] as const
}

export function getPostV2JobsJobIdFilesDeliveredAddLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2JobsJobIdFilesDeliveredAddLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.delivered.addLink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2JobsJobIdFilesDeliveredAddLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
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
  const mutationDefaults = getPostV2JobsJobIdFilesDeliveredAddLinkMutationOptions<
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

export function getPostV2JobsJobIdFilesDeliveredUploadMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/delivered/upload', 'POST'] as const
}

export function getPostV2JobsJobIdFilesDeliveredUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2JobsJobIdFilesDeliveredUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.delivered.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2JobsJobIdFilesDeliveredUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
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
  const mutationDefaults = getPostV2JobsJobIdFilesDeliveredUploadMutationOptions<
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

export function getV2JobsJobIdFilesSharedReferenceFilesQueryKey(
  params: Parameters<typeof client.v2.jobs>[0],
) {
  return ['v2', '/v2/jobs/{jobId}/files/sharedReferenceFiles', params] as const
}

export function getV2JobsJobIdFilesSharedReferenceFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2JobsJobIdFilesSharedReferenceFilesQueryKey>
  >({
    queryKey: getV2JobsJobIdFilesSharedReferenceFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.sharedReferenceFiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2JobsJobIdFilesSharedReferenceFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdFilesSharedReferenceFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2JobsJobIdFilesSharedReferenceFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2JobsJobIdFilesSharedReferenceFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdFilesSharedReferenceFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2JobsJobIdFilesSharedReferenceFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2JobsJobIdFilesSharedReferenceFilesShareMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/sharedReferenceFiles/share', 'PUT'] as const
}

export function getPutV2JobsJobIdFilesSharedReferenceFilesShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdFilesSharedReferenceFilesShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.sharedReferenceFiles.share.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdFilesSharedReferenceFilesShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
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
  const mutationDefaults = getPutV2JobsJobIdFilesSharedReferenceFilesShareMutationOptions<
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

export function getV2JobsJobIdFilesSharedWorkFilesQueryKey(
  params: Parameters<typeof client.v2.jobs>[0],
) {
  return ['v2', '/v2/jobs/{jobId}/files/sharedWorkFiles', params] as const
}

export function getV2JobsJobIdFilesSharedWorkFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2JobsJobIdFilesSharedWorkFilesQueryKey>
  >({
    queryKey: getV2JobsJobIdFilesSharedWorkFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.sharedWorkFiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2JobsJobIdFilesSharedWorkFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdFilesSharedWorkFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2JobsJobIdFilesSharedWorkFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2JobsJobIdFilesSharedWorkFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2JobsJobIdFilesSharedWorkFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2JobsJobIdFilesSharedWorkFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2JobsJobIdFilesSharedWorkFilesShareMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/sharedWorkFiles/share', 'PUT'] as const
}

export function getPutV2JobsJobIdFilesSharedWorkFilesShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdFilesSharedWorkFilesShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .jobs(params)
        .files.sharedWorkFiles.share.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdFilesSharedWorkFilesShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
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
  const mutationDefaults = getPutV2JobsJobIdFilesSharedWorkFilesShareMutationOptions<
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

export function getPutV2JobsJobIdFilesStopSharingMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/files/stopSharing', 'PUT'] as const
}

export function getPutV2JobsJobIdFilesStopSharingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdFilesStopSharingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).files.stopSharing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdFilesStopSharing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2JobsJobIdFilesStopSharingMutationOptions<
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

export function getPutV2JobsJobIdInstructionsMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/instructions', 'PUT'] as const
}

export function getPutV2JobsJobIdInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).instructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2JobsJobIdInstructionsMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2JobsJobIdStatusMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/status', 'PUT'] as const
}

export function getPutV2JobsJobIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2JobsJobIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2JobsJobIdVendorMutationKey() {
  return ['v2', '/v2/jobs/{jobId}/vendor', 'PUT'] as const
}

export function getPutV2JobsJobIdVendorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2JobsJobIdVendorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.jobs(params).vendor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2JobsJobIdVendor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2JobsJobIdVendorMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ProjectsMutationKey() {
  return ['v2', '/v2/projects', 'POST'] as const
}

export function getPostV2ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.projects.post>[0]
      options?: Parameters<typeof client.v2.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.projects.post>[0]
          options?: Parameters<typeof client.v2.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ProjectsFilesArchiveMutationKey() {
  return ['v2', '/v2/projects/files/archive', 'POST'] as const
}

export function getPostV2ProjectsFilesArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.projects.files.archive.post>[0]
      options?: Parameters<typeof client.v2.projects.files.archive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsFilesArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects.files.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsFilesArchive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.projects.files.archive.post>[0]
          options?: Parameters<typeof client.v2.projects.files.archive.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ProjectsFilesArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ProjectsFilesFileIdQueryKey(
  params: Parameters<typeof client.v2.projects.files>[0],
) {
  return ['v2', '/v2/projects/files/{fileId}', params] as const
}

export function getV2ProjectsFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsFilesFileIdQueryKey>
  >({
    queryKey: getV2ProjectsFilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.projects
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsFilesFileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsFilesFileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ProjectsFilesFileIdDownloadFileNameQueryKey(
  params: Parameters<typeof client.v2.projects.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0],
) {
  return ['v2', '/v2/projects/files/{fileId}/download/{fileName}', params, params2] as const
}

export function getV2ProjectsFilesFileIdDownloadFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsFilesFileIdDownloadFileNameQueryKey>
  >({
    queryKey: getV2ProjectsFilesFileIdDownloadFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.projects
        .files(params)
        .download(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsFilesFileIdDownloadFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsFilesFileIdDownloadFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsFilesFileIdDownloadFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsFilesFileIdDownloadFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsFilesFileIdDownloadFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsFilesFileIdDownloadFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ProjectsForExternalIdExternalProjectIdQueryKey(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
) {
  return ['v2', '/v2/projects/for-external-id/{externalProjectId}', params] as const
}

export function getV2ProjectsForExternalIdExternalProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsForExternalIdExternalProjectIdQueryKey>
  >({
    queryKey: getV2ProjectsForExternalIdExternalProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.projects['for-external-id'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsForExternalIdExternalProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsForExternalIdExternalProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsForExternalIdExternalProjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsForExternalIdExternalProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsForExternalIdExternalProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsForExternalIdExternalProjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ProjectsProjectIdQueryKey(params: Parameters<typeof client.v2.projects>[0]) {
  return ['v2', '/v2/projects/{projectId}', params] as const
}

export function getV2ProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ProjectsProjectIdAddJobMutationKey() {
  return ['v2', '/v2/projects/{projectId}/addJob', 'POST'] as const
}

export function getPostV2ProjectsProjectIdAddJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsProjectIdAddJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).addJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsProjectIdAddJob<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ProjectsProjectIdAddJobMutationOptions<TError, TOnMutateResult>(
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

export function getV2ProjectsProjectIdCatToolProjectQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/catToolProject', params] as const
}

export function getV2ProjectsProjectIdCatToolProjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['catToolProject']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdCatToolProjectQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdCatToolProjectQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .catToolProject.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdCatToolProject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdCatToolProjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['catToolProject']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdCatToolProjectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdCatToolProject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdCatToolProjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['catToolProject']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdCatToolProjectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ProjectsProjectIdClientContactsQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/clientContacts', params] as const
}

export function getV2ProjectsProjectIdClientContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdClientContactsQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdClientContactsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .clientContacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdClientContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdClientContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdClientContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdClientContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdClientContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdClientContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ProjectsProjectIdClientContactsMutationKey() {
  return ['v2', '/v2/projects/{projectId}/clientContacts', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdClientContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdClientContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).clientContacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdClientContactsMutationOptions<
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

export function getPutV2ProjectsProjectIdClientDeadlineMutationKey() {
  return ['v2', '/v2/projects/{projectId}/clientDeadline', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdClientDeadlineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdClientDeadlineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).clientDeadline.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdClientDeadline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdClientDeadlineMutationOptions<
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

export function getPutV2ProjectsProjectIdClientNotesMutationKey() {
  return ['v2', '/v2/projects/{projectId}/clientNotes', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdClientNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdClientNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).clientNotes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdClientNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdClientNotesMutationOptions<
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

export function getPutV2ProjectsProjectIdClientReferenceNumberMutationKey() {
  return ['v2', '/v2/projects/{projectId}/clientReferenceNumber', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdClientReferenceNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdClientReferenceNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .clientReferenceNumber.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdClientReferenceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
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
  const mutationDefaults = getPutV2ProjectsProjectIdClientReferenceNumberMutationOptions<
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

export function getV2ProjectsProjectIdCustomFieldsQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/customFields', params] as const
}

export function getV2ProjectsProjectIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdCustomFieldsQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ProjectsProjectIdCustomFieldsKeyMutationKey() {
  return ['v2', '/v2/projects/{projectId}/customFields/{key}', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdCustomFieldsKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['customFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdCustomFieldsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .customFields(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdCustomFieldsKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['customFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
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
  const mutationDefaults = getPutV2ProjectsProjectIdCustomFieldsKeyMutationOptions<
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

export function getV2ProjectsProjectIdFilesQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/files', params] as const
}

export function getV2ProjectsProjectIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdFilesQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ProjectsProjectIdFilesAddMutationKey() {
  return ['v2', '/v2/projects/{projectId}/files/add', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdFilesAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdFilesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).files.add.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdFilesAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdFilesAddMutationOptions<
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

export function getPostV2ProjectsProjectIdFilesAddExternalLinkMutationKey() {
  return ['v2', '/v2/projects/{projectId}/files/addExternalLink', 'POST'] as const
}

export function getPostV2ProjectsProjectIdFilesAddExternalLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsProjectIdFilesAddExternalLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .files.addExternalLink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsProjectIdFilesAddExternalLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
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
  const mutationDefaults = getPostV2ProjectsProjectIdFilesAddExternalLinkMutationOptions<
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

export function getPostV2ProjectsProjectIdFilesAddLinkMutationKey() {
  return ['v2', '/v2/projects/{projectId}/files/addLink', 'POST'] as const
}

export function getPostV2ProjectsProjectIdFilesAddLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsProjectIdFilesAddLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).files.addLink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsProjectIdFilesAddLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ProjectsProjectIdFilesAddLinkMutationOptions<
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

export function getV2ProjectsProjectIdFilesDeliverableQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/files/deliverable', params] as const
}

export function getV2ProjectsProjectIdFilesDeliverableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdFilesDeliverableQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdFilesDeliverableQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .files.deliverable.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdFilesDeliverable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdFilesDeliverableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdFilesDeliverableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdFilesDeliverable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdFilesDeliverableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdFilesDeliverableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ProjectsProjectIdFilesUploadMutationKey() {
  return ['v2', '/v2/projects/{projectId}/files/upload', 'POST'] as const
}

export function getPostV2ProjectsProjectIdFilesUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsProjectIdFilesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).files.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsProjectIdFilesUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ProjectsProjectIdFilesUploadMutationOptions<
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

export function getV2ProjectsProjectIdFinanceQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/finance', params] as const
}

export function getV2ProjectsProjectIdFinanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdFinanceQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdFinanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ProjectsProjectIdFinancePayablesMutationKey() {
  return ['v2', '/v2/projects/{projectId}/finance/payables', 'POST'] as const
}

export function getPostV2ProjectsProjectIdFinancePayablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsProjectIdFinancePayablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).finance.payables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsProjectIdFinancePayables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.projects>['finance']['payables']['post']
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
  const mutationDefaults = getPostV2ProjectsProjectIdFinancePayablesMutationOptions<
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

export function getPutV2ProjectsProjectIdFinancePayablesPayableIdMutationKey() {
  return ['v2', '/v2/projects/{projectId}/finance/payables/{payableId}', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .finance.payables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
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
  const mutationDefaults = getPutV2ProjectsProjectIdFinancePayablesPayableIdMutationOptions<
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

export function getDeleteV2ProjectsProjectIdFinancePayablesPayableIdMutationKey() {
  return ['v2', '/v2/projects/{projectId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function getDeleteV2ProjectsProjectIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProjectsProjectIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .finance.payables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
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
  const mutationDefaults = getDeleteV2ProjectsProjectIdFinancePayablesPayableIdMutationOptions<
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

export function getPostV2ProjectsProjectIdFinanceReceivablesMutationKey() {
  return ['v2', '/v2/projects/{projectId}/finance/receivables', 'POST'] as const
}

export function getPostV2ProjectsProjectIdFinanceReceivablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectsProjectIdFinanceReceivablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .finance.receivables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectsProjectIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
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
  const mutationDefaults = getPostV2ProjectsProjectIdFinanceReceivablesMutationOptions<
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

export function getPutV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationKey() {
  return ['v2', '/v2/projects/{projectId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .finance.receivables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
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
  const mutationDefaults = getPutV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getDeleteV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationKey() {
  return ['v2', '/v2/projects/{projectId}/finance/receivables/{receivableId}', 'DELETE'] as const
}

export function getDeleteV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .projects(params)
        .finance.receivables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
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
    getDeleteV2ProjectsProjectIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getPutV2ProjectsProjectIdInternalNotesMutationKey() {
  return ['v2', '/v2/projects/{projectId}/internalNotes', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdInternalNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdInternalNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).internalNotes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdInternalNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdInternalNotesMutationOptions<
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

export function getV2ProjectsProjectIdJobsQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/jobs', params] as const
}

export function getV2ProjectsProjectIdJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdJobsQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ProjectsProjectIdOrderDateMutationKey() {
  return ['v2', '/v2/projects/{projectId}/orderDate', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdOrderDateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdOrderDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).orderDate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdOrderDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdOrderDateMutationOptions<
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

export function getV2ProjectsProjectIdProcessQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/process', params] as const
}

export function getV2ProjectsProjectIdProcessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['process']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdProcessQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdProcessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .process.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectIdProcess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdProcessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['process']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdProcessQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectIdProcess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdProcessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['process']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdProcessQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ProjectsProjectIdSourceLanguageMutationKey() {
  return ['v2', '/v2/projects/{projectId}/sourceLanguage', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdSourceLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdSourceLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).sourceLanguage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdSourceLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdSourceLanguageMutationOptions<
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

export function getPutV2ProjectsProjectIdSpecializationMutationKey() {
  return ['v2', '/v2/projects/{projectId}/specialization', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdSpecializationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdSpecializationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).specialization.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdSpecialization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdSpecializationMutationOptions<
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

export function getPutV2ProjectsProjectIdStatusMutationKey() {
  return ['v2', '/v2/projects/{projectId}/status', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdStatusMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2ProjectsProjectIdTargetLanguagesMutationKey() {
  return ['v2', '/v2/projects/{projectId}/targetLanguages', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdTargetLanguagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdTargetLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).targetLanguages.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdTargetLanguages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdTargetLanguagesMutationOptions<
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

export function getPutV2ProjectsProjectIdVendorInstructionsMutationKey() {
  return ['v2', '/v2/projects/{projectId}/vendorInstructions', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdVendorInstructionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdVendorInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).vendorInstructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdVendorInstructions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.projects>['vendorInstructions']['put']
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
  const mutationDefaults = getPutV2ProjectsProjectIdVendorInstructionsMutationOptions<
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

export function getPutV2ProjectsProjectIdVolumeMutationKey() {
  return ['v2', '/v2/projects/{projectId}/volume', 'PUT'] as const
}

export function getPutV2ProjectsProjectIdVolumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ProjectsProjectIdVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.projects(params).volume.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ProjectsProjectIdVolume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ProjectsProjectIdVolumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2QuotesMutationKey() {
  return ['v2', '/v2/quotes', 'POST'] as const
}

export function getPostV2QuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.quotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.quotes.post>[0]
      options?: Parameters<typeof client.v2.quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.quotes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.quotes.post>[0]
          options?: Parameters<typeof client.v2.quotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2QuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2QuotesFilesArchiveMutationKey() {
  return ['v2', '/v2/quotes/files/archive', 'POST'] as const
}

export function getPostV2QuotesFilesArchiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.quotes.files.archive.post>[0]
      options?: Parameters<typeof client.v2.quotes.files.archive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QuotesFilesArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes.files.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2QuotesFilesArchive<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.quotes.files.archive.post>[0]
          options?: Parameters<typeof client.v2.quotes.files.archive.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2QuotesFilesArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2QuotesFilesFileIdQueryKey(
  params: Parameters<typeof client.v2.quotes.files>[0],
) {
  return ['v2', '/v2/quotes/files/{fileId}', params] as const
}

export function getV2QuotesFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesFilesFileIdQueryKey>
  >({
    queryKey: getV2QuotesFilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.quotes
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesFilesFileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesFilesFileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2QuotesFilesFileIdDownloadFileNameQueryKey(
  params: Parameters<typeof client.v2.quotes.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0],
) {
  return ['v2', '/v2/quotes/files/{fileId}/download/{fileName}', params, params2] as const
}

export function getV2QuotesFilesFileIdDownloadFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesFilesFileIdDownloadFileNameQueryKey>
  >({
    queryKey: getV2QuotesFilesFileIdDownloadFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.quotes
        .files(params)
        .download(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesFilesFileIdDownloadFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesFilesFileIdDownloadFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesFilesFileIdDownloadFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesFilesFileIdDownloadFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesFilesFileIdDownloadFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesFilesFileIdDownloadFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2QuotesQuoteIdQueryKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}', params] as const
}

export function getV2QuotesQuoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesQuoteIdQueryKey>
  >({
    queryKey: getV2QuotesQuoteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2QuotesQuoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2QuotesQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2QuotesQuoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2QuotesQuoteIdBusinessDaysMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/businessDays', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdBusinessDaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdBusinessDaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).businessDays.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdBusinessDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdBusinessDaysMutationOptions<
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

export function getV2QuotesQuoteIdClientContactsQueryKey(
  params: Parameters<typeof client.v2.quotes>[0],
) {
  return ['v2', '/v2/quotes/{quoteId}/clientContacts', params] as const
}

export function getV2QuotesQuoteIdClientContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesQuoteIdClientContactsQueryKey>
  >({
    queryKey: getV2QuotesQuoteIdClientContactsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .clientContacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesQuoteIdClientContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdClientContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesQuoteIdClientContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesQuoteIdClientContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdClientContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesQuoteIdClientContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2QuotesQuoteIdClientContactsMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/clientContacts', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdClientContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdClientContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).clientContacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdClientContactsMutationOptions<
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

export function getPutV2QuotesQuoteIdClientNotesMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/clientNotes', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdClientNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdClientNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).clientNotes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdClientNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdClientNotesMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2QuotesQuoteIdClientReferenceNumberMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/clientReferenceNumber', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdClientReferenceNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdClientReferenceNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .clientReferenceNumber.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdClientReferenceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']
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
  const mutationDefaults = getPutV2QuotesQuoteIdClientReferenceNumberMutationOptions<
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

export function getV2QuotesQuoteIdCustomFieldsQueryKey(
  params: Parameters<typeof client.v2.quotes>[0],
) {
  return ['v2', '/v2/quotes/{quoteId}/customFields', params] as const
}

export function getV2QuotesQuoteIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesQuoteIdCustomFieldsQueryKey>
  >({
    queryKey: getV2QuotesQuoteIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesQuoteIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesQuoteIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesQuoteIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['customFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesQuoteIdCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2QuotesQuoteIdCustomFieldsKeyMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/customFields/{key}', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdCustomFieldsKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['customFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdCustomFieldsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .customFields(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdCustomFieldsKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['customFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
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
  const mutationDefaults = getPutV2QuotesQuoteIdCustomFieldsKeyMutationOptions<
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

export function getPutV2QuotesQuoteIdExpectedDeliveryDateMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/expectedDeliveryDate', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdExpectedDeliveryDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdExpectedDeliveryDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).expectedDeliveryDate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdExpectedDeliveryDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']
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
  const mutationDefaults = getPutV2QuotesQuoteIdExpectedDeliveryDateMutationOptions<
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

export function getV2QuotesQuoteIdFilesQueryKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}/files', params] as const
}

export function getV2QuotesQuoteIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesQuoteIdFilesQueryKey>
  >({
    queryKey: getV2QuotesQuoteIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesQuoteIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesQuoteIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesQuoteIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesQuoteIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2QuotesQuoteIdFilesAddMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/files/add', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdFilesAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdFilesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).files.add.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdFilesAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdFilesAddMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2QuotesQuoteIdFilesUploadMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/files/upload', 'POST'] as const
}

export function getPostV2QuotesQuoteIdFilesUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QuotesQuoteIdFilesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).files.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2QuotesQuoteIdFilesUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2QuotesQuoteIdFilesUploadMutationOptions<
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

export function getV2QuotesQuoteIdFinanceQueryKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}/finance', params] as const
}

export function getV2QuotesQuoteIdFinanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesQuoteIdFinanceQueryKey>
  >({
    queryKey: getV2QuotesQuoteIdFinanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesQuoteIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesQuoteIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesQuoteIdFinance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdFinanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesQuoteIdFinanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2QuotesQuoteIdFinancePayablesMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/payables', 'POST'] as const
}

export function getPostV2QuotesQuoteIdFinancePayablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QuotesQuoteIdFinancePayablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).finance.payables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2QuotesQuoteIdFinancePayables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.quotes>['finance']['payables']['post']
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
  const mutationDefaults = getPostV2QuotesQuoteIdFinancePayablesMutationOptions<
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

export function getPutV2QuotesQuoteIdFinancePayablesPayableIdMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/payables/{payableId}', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .finance.payables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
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
  const mutationDefaults = getPutV2QuotesQuoteIdFinancePayablesPayableIdMutationOptions<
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

export function getDeleteV2QuotesQuoteIdFinancePayablesPayableIdMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function getDeleteV2QuotesQuoteIdFinancePayablesPayableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2QuotesQuoteIdFinancePayablesPayableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .finance.payables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2QuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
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
  const mutationDefaults = getDeleteV2QuotesQuoteIdFinancePayablesPayableIdMutationOptions<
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

export function getPostV2QuotesQuoteIdFinanceReceivablesMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/receivables', 'POST'] as const
}

export function getPostV2QuotesQuoteIdFinanceReceivablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QuotesQuoteIdFinanceReceivablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).finance.receivables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2QuotesQuoteIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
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
  const mutationDefaults = getPostV2QuotesQuoteIdFinanceReceivablesMutationOptions<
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

export function getPutV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .finance.receivables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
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
  const mutationDefaults = getPutV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getDeleteV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/receivables/{receivableId}', 'DELETE'] as const
}

export function getDeleteV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .finance.receivables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2QuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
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
  const mutationDefaults = getDeleteV2QuotesQuoteIdFinanceReceivablesReceivableIdMutationOptions<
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

export function getPutV2QuotesQuoteIdInternalNotesMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/internalNotes', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdInternalNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdInternalNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).internalNotes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdInternalNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdInternalNotesMutationOptions<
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

export function getV2QuotesQuoteIdJobsQueryKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}/jobs', params] as const
}

export function getV2QuotesQuoteIdJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v2.quotes>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2QuotesQuoteIdJobsQueryKey>
  >({
    queryKey: getV2QuotesQuoteIdJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .quotes(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2QuotesQuoteIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2QuotesQuoteIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2QuotesQuoteIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2QuotesQuoteIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2QuotesQuoteIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2QuotesQuoteIdQuoteExpiryMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/quoteExpiry', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdQuoteExpiryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdQuoteExpiryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).quoteExpiry.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdQuoteExpiry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdQuoteExpiryMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2QuotesQuoteIdSourceLanguageMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/sourceLanguage', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdSourceLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdSourceLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).sourceLanguage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdSourceLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdSourceLanguageMutationOptions<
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

export function getPutV2QuotesQuoteIdSpecializationMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/specialization', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdSpecializationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdSpecializationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).specialization.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdSpecialization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdSpecializationMutationOptions<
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

export function getPutV2QuotesQuoteIdStatusMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/status', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdStatusMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2QuotesQuoteIdTargetLanguagesMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/targetLanguages', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdTargetLanguagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdTargetLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).targetLanguages.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdTargetLanguages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdTargetLanguagesMutationOptions<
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

export function getPutV2QuotesQuoteIdVendorInstructionsMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/vendorInstructions', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdVendorInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdVendorInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).vendorInstructions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdVendorInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdVendorInstructionsMutationOptions<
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

export function getPutV2QuotesQuoteIdVolumeMutationKey() {
  return ['v2', '/v2/quotes/{quoteId}/volume', 'PUT'] as const
}

export function getPutV2QuotesQuoteIdVolumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2QuotesQuoteIdVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.quotes(params).volume.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2QuotesQuoteIdVolume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2QuotesQuoteIdVolumeMutationOptions<TError, TOnMutateResult>(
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
