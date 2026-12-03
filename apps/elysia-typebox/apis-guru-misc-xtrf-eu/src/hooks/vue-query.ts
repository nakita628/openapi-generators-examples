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

export function getAccountingCustomersInvoicesQueryOptions(
  options?: Parameters<typeof client.accounting.customers.invoices.get>[0],
) {
  return {
    queryKey: getAccountingCustomersInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAccountingCustomersInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers.invoices.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountingCustomersInvoicesIdsQueryOptions(
  options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0],
) {
  return {
    queryKey: getAccountingCustomersInvoicesIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers.invoices.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAccountingCustomersInvoicesIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers.invoices.ids.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountingCustomersInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountingCustomersInvoicesInvoiceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.invoices>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
) {
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}/dates',
    toValue(params),
  ] as const
}

export function getAccountingCustomersInvoicesInvoiceIdDatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdDatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers
        .invoices(toValue(params))
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdDatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers
          .invoices(toValue(params))
          .dates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
) {
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}/document',
    toValue(params),
  ] as const
}

export function getAccountingCustomersInvoicesInvoiceIdDocumentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounting.customers.invoices>['document']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers
        .invoices(toValue(params))
        .document.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdDocumentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers
          .invoices(toValue(params))
          .document.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                typeof client.accounting.customers.invoices
              >['duplicate']['proForma']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.accounting.customers.invoices
              >['duplicate']['proForma']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
) {
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}/paymentTerms',
    toValue(params),
  ] as const
}

export function getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers
        .invoices(toValue(params))
        .paymentTerms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdPaymentTermsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers
          .invoices(toValue(params))
          .paymentTerms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
) {
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}/payments',
    toValue(params),
  ] as const
}

export function getAccountingCustomersInvoicesInvoiceIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounting.customers.invoices>['payments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers
        .invoices(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingCustomersInvoicesInvoiceIdPaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers
          .invoices(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.payments>[0]>) {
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
        .payments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.payments>['delete']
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

export function getAccountingProvidersInvoicesQueryOptions(
  options?: Parameters<typeof client.accounting.providers.invoices.get>[0],
) {
  return {
    queryKey: getAccountingProvidersInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.providers.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingProvidersInvoicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAccountingProvidersInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.providers.invoices.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountingProvidersInvoicesIdsQueryOptions(
  options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0],
) {
  return {
    queryKey: getAccountingProvidersInvoicesIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.providers.invoices.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingProvidersInvoicesIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAccountingProvidersInvoicesIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.providers.invoices.ids.get({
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

export function getAccountingProvidersInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}', toValue(params)] as const
}

export function getAccountingProvidersInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingProvidersInvoicesInvoiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.providers
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingProvidersInvoicesInvoiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.providers
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.invoices>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
) {
  return [
    'accounting',
    '/accounting/providers/invoices/{invoiceId}/document',
    toValue(params),
  ] as const
}

export function getAccountingProvidersInvoicesInvoiceIdDocumentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounting.providers.invoices>['document']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.providers
        .invoices(toValue(params))
        .document.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingProvidersInvoicesInvoiceIdDocumentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.providers
          .invoices(toValue(params))
          .document.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
) {
  return [
    'accounting',
    '/accounting/providers/invoices/{invoiceId}/payments',
    toValue(params),
  ] as const
}

export function getAccountingProvidersInvoicesInvoiceIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounting.providers.invoices>['payments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.providers
        .invoices(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountingProvidersInvoicesInvoiceIdPaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.providers
          .invoices(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.payments>[0]>) {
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
        .payments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.providers.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.payments>['delete']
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

export function getBrowserQueryOptions(options?: Parameters<typeof client.browser.get>[0]) {
  return {
    queryKey: getBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrowser<
  TData = Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
          ReturnType<typeof getBrowserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.browser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser.get({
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

export function getBrowserCsvQueryKey(options?: Parameters<typeof client.browser.csv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/csv', keyArgs] as const
}

export function getBrowserCsvQueryOptions(options?: Parameters<typeof client.browser.csv.get>[0]) {
  return {
    queryKey: getBrowserCsvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser.csv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrowserCsv<
  TData = Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browser.csv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
          ReturnType<typeof getBrowserCsvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.browser.csv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrowserCsvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser.csv.get({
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

export function getBrowserViewsDetailsForClassNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/views/details/for/{className}', toValue(params), keyArgs] as const
}

export function getBrowserViewsDetailsForClassNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsDetailsForClassNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser.views.details
        .for(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsDetailsForClassNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsDetailsForClassNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser.views.details
          .for(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBrowserViewsDetailsForClassNameViewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views.details.for>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'browser',
    '/browser/views/details/for/{className}/{viewId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBrowserViewsDetailsForClassNameViewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views.details.for>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBrowserViewsDetailsForClassNameViewIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser.views.details
        .for(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views.details.for>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsDetailsForClassNameViewIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBrowserViewsDetailsForClassNameViewIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser.views.details
          .for(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views.details.for>>[0]>,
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
        .for(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.details.for>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views.details.for>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.for>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/views/for/{className}', toValue(params), keyArgs] as const
}

export function getBrowserViewsForClassNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.for>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsForClassNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser.views
        .for(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.for>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsForClassNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsForClassNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser.views
          .for(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views.for>[0]>) {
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
      const { data, error } = await client.browser.views.for(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views.for>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBrowserViewsViewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}', toValue(params)] as const
}

export function getBrowserViewsViewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser.views(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser.views(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}/columns', toValue(params)] as const
}

export function getBrowserViewsViewIdColumnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['columns']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdColumnsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdColumnsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdColumnsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .columns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser.views(toValue(params)).columns.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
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
        .views(toValue(params))
        .columns(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
) {
  return [
    'browser',
    '/browser/views/{viewId}/columns/{columnName}/settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBrowserViewsViewIdColumnsColumnNameSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .columns(toValue(params2))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBrowserViewsViewIdColumnsColumnNameSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .columns(toValue(params2))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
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
        .views(toValue(params))
        .columns(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['columns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}/filter', toValue(params)] as const
}

export function getBrowserViewsViewIdFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['filter']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdFilterQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .filter.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdFilterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdFilterQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .filter.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser.views(toValue(params)).filter.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['filter']>[0]>,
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
      const { data, error } = await client.browser
        .views(toValue(params))
        .filter(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.browser.views>['filter']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}/order', toValue(params)] as const
}

export function getBrowserViewsViewIdOrderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['order']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdOrderQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .order.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdOrderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdOrderQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .order.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser.views(toValue(params)).order.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}/permissions', toValue(params)] as const
}

export function getBrowserViewsViewIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser
        .views(toValue(params))
        .permissions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}/settings', toValue(params)] as const
}

export function getBrowserViewsViewIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser
        .views(toValue(params))
        .settings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
) {
  return ['browser', '/browser/views/{viewId}/settings/local', toValue(params)] as const
}

export function getBrowserViewsViewIdSettingsLocalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['get']>[0],
) {
  return {
    queryKey: computed(() => getBrowserViewsViewIdSettingsLocalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browser
        .views(toValue(params))
        .settings.local.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBrowserViewsViewIdSettingsLocalQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBrowserViewsViewIdSettingsLocalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browser
          .views(toValue(params))
          .settings.local.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>) {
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
      const { data, error } = await client.browser
        .views(toValue(params))
        .settings.local.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.browser.views>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>
            >,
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
        { mutationFn?: unknown }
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

export function getCustomersQueryOptions(options?: Parameters<typeof client.customers.get>[0]) {
  return {
    queryKey: getCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.customers.post>[0]
            options?: Parameters<typeof client.customers.post>[1]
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

export function getCustomersIdsQueryOptions(
  options?: Parameters<typeof client.customers.ids.get>[0],
) {
  return {
    queryKey: getCustomersIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersIds<
  TData = Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomersIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomersIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers.ids.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.customers.persons.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.customers.persons.post>[0]
            options?: Parameters<typeof client.customers.persons.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getCustomersPersonsIdsQueryOptions(
  options?: Parameters<typeof client.customers.persons.ids.get>[0],
) {
  return {
    queryKey: getCustomersPersonsIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers.persons.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersPersonsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.persons.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomersPersonsIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers.persons.ids.get({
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

export function getCustomersPersonsPersonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
) {
  return ['customers', '/customers/persons/{personId}', toValue(params)] as const
}

export function getCustomersPersonsPersonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: Parameters<ReturnType<typeof client.customers.persons>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersPersonsPersonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers
        .persons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersPersonsPersonIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersPersonsPersonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers
          .persons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>) {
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
      const { data, error } = await client.customers.persons(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>) {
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
      const { data, error } = await client.customers.persons(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
) {
  return ['customers', '/customers/persons/{personId}/contact', toValue(params)] as const
}

export function getCustomersPersonsPersonIdContactQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersPersonsPersonIdContactQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers
        .persons(toValue(params))
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersPersonsPersonIdContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersPersonsPersonIdContactQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers
          .persons(toValue(params))
          .contact.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>) {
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
      const { data, error } = await client.customers
        .persons(toValue(params))
        .contact.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
) {
  return ['customers', '/customers/persons/{personId}/customFields', toValue(params)] as const
}

export function getCustomersPersonsPersonIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersPersonsPersonIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers
        .persons(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersPersonsPersonIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersPersonsPersonIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers
          .persons(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>) {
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
      const { data, error } = await client.customers
        .persons(toValue(params))
        .customFields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.persons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers.priceLists>[0]>) {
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
      const { data, error } = await client.customers
        .priceLists(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers.priceLists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customerId}', toValue(params), keyArgs] as const
}

export function getCustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{customerId}/address', toValue(params)] as const
}

export function getCustomersCustomerIdAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['address']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .address.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).address.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{customerId}/categories', toValue(params)] as const
}

export function getCustomersCustomerIdCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['categories']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdCategoriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdCategoriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .categories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).categories.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{customerId}/contact', toValue(params)] as const
}

export function getCustomersCustomerIdContactQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['contact']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdContactQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdContactQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .contact.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).contact.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{customerId}/correspondenceAddress', toValue(params)] as const
}

export function getCustomersCustomerIdCorrespondenceAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdCorrespondenceAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .correspondenceAddress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdCorrespondenceAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdCorrespondenceAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .correspondenceAddress.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
        .customers(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{customerId}/customFields', toValue(params)] as const
}

export function getCustomersCustomerIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client
        .customers(toValue(params))
        .customFields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['customFields']>[0]>,
) {
  return [
    'customers',
    '/customers/{customerId}/customFields/{customFieldKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['customFields']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .customFields(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['customFields']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersCustomerIdCustomFieldsCustomFieldKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .customFields(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['customFields']>[0]>,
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
        .customers(toValue(params))
        .customFields(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['customFields']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{customerId}/industries', toValue(params)] as const
}

export function getCustomersCustomerIdIndustriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['industries']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersCustomerIdIndustriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .industries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersCustomerIdIndustriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersCustomerIdIndustriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .industries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).industries.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDictionariesActiveQueryOptions(
  options?: Parameters<typeof client.dictionaries.active.get>[0],
) {
  return {
    queryKey: getDictionariesActiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dictionaries.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.dictionaries.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.dictionaries.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDictionariesActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dictionaries.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDictionariesActiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dictionaries.active.get({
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

export function getDictionariesAllQueryKey() {
  return ['dictionaries', '/dictionaries/all'] as const
}

export function getDictionariesAllQueryOptions(
  options?: Parameters<typeof client.dictionaries.all.get>[0],
) {
  return {
    queryKey: getDictionariesAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dictionaries.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDictionariesAll<
  TData = Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
          ReturnType<typeof getDictionariesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dictionaries.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDictionariesAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dictionaries.all.get({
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

export function getDictionariesCurrencyIsoCodeExchangeRateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries.currency>[0]>,
) {
  return ['dictionaries', '/dictionaries/currency/{isoCode}/exchangeRate', toValue(params)] as const
}

export function getDictionariesCurrencyIsoCodeExchangeRateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries.currency>[0]>,
  options?: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>[0],
) {
  return {
    queryKey: computed(() => getDictionariesCurrencyIsoCodeExchangeRateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dictionaries
        .currency(toValue(params))
        .exchangeRate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries.currency>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDictionariesCurrencyIsoCodeExchangeRateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDictionariesCurrencyIsoCodeExchangeRateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dictionaries
          .currency(toValue(params))
          .exchangeRate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dictionaries.currency>[0]>) {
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
        .currency(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries.currency>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dictionaries', '/dictionaries/{type}/active', toValue(params), keyArgs] as const
}

export function getDictionariesTypeActiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0],
) {
  return {
    queryKey: computed(() => getDictionariesTypeActiveQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dictionaries(toValue(params))
        .active.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDictionariesTypeActiveQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDictionariesTypeActiveQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dictionaries(toValue(params))
          .active.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDictionariesTypeAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dictionaries', '/dictionaries/{type}/all', toValue(params), keyArgs] as const
}

export function getDictionariesTypeAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getDictionariesTypeAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dictionaries(toValue(params))
        .all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDictionariesTypeAllQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDictionariesTypeAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dictionaries(toValue(params))
          .all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDictionariesTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dictionaries>>[0]>,
) {
  return ['dictionaries', '/dictionaries/{type}/{id}', toValue(params), toValue(params2)] as const
}

export function getDictionariesTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dictionaries>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dictionaries>>['get']>[0],
) {
  return {
    queryKey: computed(() => getDictionariesTypeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dictionaries(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dictionaries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dictionaries>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDictionariesTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDictionariesTypeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dictionaries(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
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

export function getJobsJobIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return ['jobs', '/jobs/{jobId}', toValue(params)] as const
}

export function getJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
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
      const { data, error } = await client.jobs(toValue(params)).dates.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getJobsJobIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
) {
  return ['jobs', '/jobs/{jobId}/files', toValue(params)] as const
}

export function getJobsJobIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsJobIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsJobIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsJobIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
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
      const { data, error } = await client.jobs(toValue(params)).files.output.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.jobs>['files']>[0]>,
) {
  return ['jobs', '/jobs/{jobId}/files/{fileId}', toValue(params), toValue(params2)] as const
}

export function getJobsJobIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.jobs>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsJobIdFilesFileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.jobs>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsJobIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getJobsJobIdFilesFileIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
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
      const { data, error } = await client.jobs(toValue(params)).instructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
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
      const { data, error } = await client.jobs(toValue(params)).status.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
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
      const { data, error } = await client.jobs(toValue(params)).vendor.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getLicenseQueryOptions(options?: Parameters<typeof client.license.get>[0]) {
  return {
    queryKey: getLicenseQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLicense<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
          ReturnType<typeof getLicenseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLicenseQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.license.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.license.refresh.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.license.refresh.post>[0]
            options?: Parameters<typeof client.license.refresh.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.macros>[0]>) {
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
      const { data, error } = await client.macros(toValue(params)).run.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.macros>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects.files>[0]>,
) {
  return ['projects', '/projects/files/{fileId}/download', toValue(params)] as const
}

export function getProjectsFilesFileIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects.files>[0]>,
  options?: Parameters<ReturnType<typeof client.projects.files>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsFilesFileIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects
        .files(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsFilesFileIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsFilesFileIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects
          .files(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsIdsQueryKey(options?: Parameters<typeof client.projects.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/ids', keyArgs] as const
}

export function getProjectsIdsQueryOptions(
  options?: Parameters<typeof client.projects.ids.get>[0],
) {
  return {
    queryKey: getProjectsIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsIds<
  TData = Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.ids.get({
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

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/contacts', toValue(params)] as const
}

export function getProjectsProjectIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).contacts.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/customFields', toValue(params)] as const
}

export function getProjectsProjectIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).customFields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProjectsProjectIdDatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/dates', toValue(params)] as const
}

export function getProjectsProjectIdDatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['dates']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdDatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdDatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .dates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).dates.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProjectsProjectIdFinanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/finance', toValue(params)] as const
}

export function getProjectsProjectIdFinanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['finance']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdFinanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdFinanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdFinanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .finance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        .finance.payables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['finance']['payables']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        .finance.receivables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.projects>['finance']['receivables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['finance']['receivables']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/instructions', toValue(params)] as const
}

export function getProjectsProjectIdInstructionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['instructions']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdInstructionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .instructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdInstructionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdInstructionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .instructions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).instructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        .languageCombinations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).tasks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProvidersIdsQueryOptions(
  options?: Parameters<typeof client.providers.ids.get>[0],
) {
  return {
    queryKey: getProvidersIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.providers.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProvidersIds<
  TData = Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
          ReturnType<typeof getProvidersIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProvidersIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.providers.ids.get({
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

export function getProvidersPersonsIdsQueryKey(
  options?: Parameters<typeof client.providers.persons.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/persons/ids', keyArgs] as const
}

export function getProvidersPersonsIdsQueryOptions(
  options?: Parameters<typeof client.providers.persons.ids.get>[0],
) {
  return {
    queryKey: getProvidersPersonsIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.providers.persons.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersPersonsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.persons.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProvidersPersonsIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.providers.persons.ids.get({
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

export function getProvidersPersonsPersonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
) {
  return ['providers', '/providers/persons/{personId}', toValue(params)] as const
}

export function getProvidersPersonsPersonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: Parameters<ReturnType<typeof client.providers.persons>['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersPersonsPersonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.providers
        .persons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersPersonsPersonIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersPersonsPersonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.providers
          .persons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>) {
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
      const { data, error } = await client.providers.persons(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
) {
  return ['providers', '/providers/persons/{personId}/contact', toValue(params)] as const
}

export function getProvidersPersonsPersonIdContactQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: Parameters<ReturnType<typeof client.providers.persons>['contact']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersPersonsPersonIdContactQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.providers
        .persons(toValue(params))
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersPersonsPersonIdContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersPersonsPersonIdContactQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.providers
          .persons(toValue(params))
          .contact.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProvidersPersonsPersonIdCustomFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
) {
  return ['providers', '/providers/persons/{personId}/customFields', toValue(params)] as const
}

export function getProvidersPersonsPersonIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: Parameters<ReturnType<typeof client.providers.persons>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersPersonsPersonIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.providers
        .persons(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersPersonsPersonIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersPersonsPersonIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.providers
          .persons(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>) {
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
        .persons(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.persons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.providers.priceLists>[0]>) {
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
      const { data, error } = await client.providers
        .priceLists(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers.priceLists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{providerId}', toValue(params), keyArgs] as const
}

export function getProvidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersProviderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersProviderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>) {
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
      const { data, error } = await client.providers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
) {
  return ['providers', '/providers/{providerId}/address', toValue(params)] as const
}

export function getProvidersProviderIdAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['address']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersProviderIdAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .providers(toValue(params))
        .address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersProviderIdAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersProviderIdAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .providers(toValue(params))
          .address.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProvidersProviderIdCompetenciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
) {
  return ['providers', '/providers/{providerId}/competencies', toValue(params)] as const
}

export function getProvidersProviderIdCompetenciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['competencies']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersProviderIdCompetenciesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .providers(toValue(params))
        .competencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersProviderIdCompetenciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersProviderIdCompetenciesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .providers(toValue(params))
          .competencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProvidersProviderIdContactQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
) {
  return ['providers', '/providers/{providerId}/contact', toValue(params)] as const
}

export function getProvidersProviderIdContactQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['contact']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersProviderIdContactQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .providers(toValue(params))
        .contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersProviderIdContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersProviderIdContactQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .providers(toValue(params))
          .contact.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProvidersProviderIdCorrespondenceAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
) {
  return ['providers', '/providers/{providerId}/correspondenceAddress', toValue(params)] as const
}

export function getProvidersProviderIdCorrespondenceAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['correspondenceAddress']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersProviderIdCorrespondenceAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .providers(toValue(params))
        .correspondenceAddress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersProviderIdCorrespondenceAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersProviderIdCorrespondenceAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .providers(toValue(params))
          .correspondenceAddress.get({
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

export function getProvidersProviderIdCustomFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
) {
  return ['providers', '/providers/{providerId}/customFields', toValue(params)] as const
}

export function getProvidersProviderIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.providers>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersProviderIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .providers(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersProviderIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProvidersProviderIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .providers(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>) {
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
        .providers(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getQuotesIdsQueryOptions(options?: Parameters<typeof client.quotes.ids.get>[0]) {
  return {
    queryKey: getQuotesIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quotes.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuotesIds<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
          ReturnType<typeof getQuotesIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotes.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuotesIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quotes.ids.get({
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

export function getQuotesQuoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/{quoteId}', toValue(params), keyArgs] as const
}

export function getQuotesQuoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQuotesQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteQuotesQuoteIdMutationKey() {
  return ['quotes', '/quotes/{quoteId}', 'DELETE'] as const
}

export function getDeleteQuotesQuoteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client.quotes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client
        .quotes(toValue(params))
        .confirmation.send.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.quotes>['confirmation']['send']['post']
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

export function getQuotesQuoteIdCustomFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
) {
  return ['quotes', '/quotes/{quoteId}/customFields', toValue(params)] as const
}

export function getQuotesQuoteIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client.quotes(toValue(params)).customFields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getQuotesQuoteIdDatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
) {
  return ['quotes', '/quotes/{quoteId}/dates', toValue(params)] as const
}

export function getQuotesQuoteIdDatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIdDatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIdDatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIdDatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .dates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuotesQuoteIdFinanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
) {
  return ['quotes', '/quotes/{quoteId}/finance', toValue(params)] as const
}

export function getQuotesQuoteIdFinanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['finance']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIdFinanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIdFinanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIdFinanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .finance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client
        .quotes(toValue(params))
        .finance.payables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0]>,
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
        .quotes(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0]>,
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
        .quotes(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client
        .quotes(toValue(params))
        .finance.receivables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0]
  >,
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
        .quotes(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0]
  >,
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
        .quotes(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getQuotesQuoteIdInstructionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
) {
  return ['quotes', '/quotes/{quoteId}/instructions', toValue(params)] as const
}

export function getQuotesQuoteIdInstructionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['instructions']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesQuoteIdInstructionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .instructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesQuoteIdInstructionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesQuoteIdInstructionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .instructions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client.quotes(toValue(params)).instructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client
        .quotes(toValue(params))
        .languageCombinations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.quotes>['languageCombinations']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client.quotes(toValue(params)).start.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>) {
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
      const { data, error } = await client.quotes(toValue(params)).tasks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>) {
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
      const { data, error } = await client.reports(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>) {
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
      const { data, error } = await client.reports(toValue(params)).duplicate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>) {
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
      const { data, error } = await client.reports(toValue(params)).preferred.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getReportsReportIdResultCsvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
) {
  return ['reports', '/reports/{reportId}/result/csv', toValue(params)] as const
}

export function getReportsReportIdResultCsvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.reports>['result']['csv']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsReportIdResultCsvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reports(toValue(params))
        .result.csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsReportIdResultCsvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReportsReportIdResultCsvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reports(toValue(params))
          .result.csv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportsReportIdResultPrinterFriendlyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
) {
  return ['reports', '/reports/{reportId}/result/printerFriendly', toValue(params)] as const
}

export function getReportsReportIdResultPrinterFriendlyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsReportIdResultPrinterFriendlyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reports(toValue(params))
        .result.printerFriendly.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsReportIdResultPrinterFriendlyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReportsReportIdResultPrinterFriendlyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reports(toValue(params))
          .result.printerFriendly.get({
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

export function getServicesActiveQueryKey(
  options?: Parameters<typeof client.services.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/active', keyArgs] as const
}

export function getServicesActiveQueryOptions(
  options?: Parameters<typeof client.services.active.get>[0],
) {
  return {
    queryKey: getServicesActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.services.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServicesActive<
  TData = Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
          ReturnType<typeof getServicesActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicesActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.services.active.get({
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

export function getServicesAllQueryKey(options?: Parameters<typeof client.services.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/all', keyArgs] as const
}

export function getServicesAllQueryOptions(
  options?: Parameters<typeof client.services.all.get>[0],
) {
  return {
    queryKey: getServicesAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.services.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServicesAll<
  TData = Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
          ReturnType<typeof getServicesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicesAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.services.all.get({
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

export function getSubscriptionQueryKey() {
  return ['subscription', '/subscription'] as const
}

export function getSubscriptionQueryOptions(
  options?: Parameters<typeof client.subscription.get>[0],
) {
  return {
    queryKey: getSubscriptionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscription.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscription.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscription.post>[0]
            options?: Parameters<typeof client.subscription.post>[1]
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

export function getSubscriptionSupportsQueryOptions(
  options?: Parameters<typeof client.subscription.supports.get>[0],
) {
  return {
    queryKey: getSubscriptionSupportsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscription.supports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscription.supports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscription.supports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionSupportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.supports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionSupportsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscription.supports.get({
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

export function getDeleteSubscriptionSubscriptionIdMutationKey() {
  return ['subscription', '/subscription/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteSubscriptionSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscription>[0]>) {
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
      const { data, error } = await client.subscription(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscription>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client
        .tasks(toValue(params))
        .clientTaskPONumber.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTasksTaskIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}/contacts', toValue(params)] as const
}

export function getTasksTaskIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).contacts.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTasksTaskIdCustomFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}/customFields', toValue(params)] as const
}

export function getTasksTaskIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).customFields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTasksTaskIdDatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}/dates', toValue(params)] as const
}

export function getTasksTaskIdDatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdDatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdDatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdDatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .dates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).dates.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTasksTaskIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}/files', toValue(params)] as const
}

export function getTasksTaskIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).files.input.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTasksTaskIdInstructionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}/instructions', toValue(params)] as const
}

export function getTasksTaskIdInstructionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['instructions']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdInstructionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .instructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdInstructionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdInstructionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .instructions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).instructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTasksTaskIdProgressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}/progress', toValue(params)] as const
}

export function getTasksTaskIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['progress']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdProgressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdProgressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).start.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function getUsersMeTimeZoneQueryKey() {
  return ['users', '/users/me/timeZone'] as const
}

export function getUsersMeTimeZoneQueryOptions(
  options?: Parameters<typeof client.users.me.timeZone.get>[0],
) {
  return {
    queryKey: getUsersMeTimeZoneQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.timeZone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.timeZone.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.me.timeZone.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeTimeZoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.timeZone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeTimeZoneQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.timeZone.get({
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

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}', toValue(params)] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'PUT'] as const
}

export function getPutUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserIdCustomFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/customFields', toValue(params)] as const
}

export function getUsersUserIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).customFields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['customFields']>[0]>,
) {
  return [
    'users',
    '/users/{userId}/customFields/{customFieldKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserIdCustomFieldsCustomFieldKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['customFields']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdCustomFieldsCustomFieldKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .customFields(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['customFields']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdCustomFieldsCustomFieldKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdCustomFieldsCustomFieldKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .customFields(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['customFields']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .customFields(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['customFields']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).password.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2JobsForExternalIdQueryOptions(
  options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0],
) {
  return {
    queryKey: getV2JobsForExternalIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.jobs['for-external-id'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2JobsForExternalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2JobsForExternalIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.jobs['for-external-id'].get({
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

export function getV2JobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
) {
  return ['v2', '/v2/jobs/{jobId}', toValue(params)] as const
}

export function getV2JobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2JobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2JobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2JobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2.jobs(toValue(params)).dates.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .files.addExternalLink.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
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

export function getV2JobsJobIdFilesDeliveredQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
) {
  return ['v2', '/v2/jobs/{jobId}/files/delivered', toValue(params)] as const
}

export function getV2JobsJobIdFilesDeliveredQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2JobsJobIdFilesDeliveredQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .files.delivered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2JobsJobIdFilesDeliveredQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2JobsJobIdFilesDeliveredQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .jobs(toValue(params))
          .files.delivered.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .files.delivered.add.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
        .jobs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
        .jobs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
) {
  return ['v2', '/v2/jobs/{jobId}/files/sharedReferenceFiles', toValue(params)] as const
}

export function getV2JobsJobIdFilesSharedReferenceFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2JobsJobIdFilesSharedReferenceFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .files.sharedReferenceFiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2JobsJobIdFilesSharedReferenceFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2JobsJobIdFilesSharedReferenceFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .jobs(toValue(params))
          .files.sharedReferenceFiles.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
        .jobs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
) {
  return ['v2', '/v2/jobs/{jobId}/files/sharedWorkFiles', toValue(params)] as const
}

export function getV2JobsJobIdFilesSharedWorkFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2JobsJobIdFilesSharedWorkFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .files.sharedWorkFiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2JobsJobIdFilesSharedWorkFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2JobsJobIdFilesSharedWorkFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .jobs(toValue(params))
          .files.sharedWorkFiles.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
        .jobs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2
        .jobs(toValue(params))
        .files.stopSharing.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2.jobs(toValue(params)).instructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2.jobs(toValue(params)).status.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>) {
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
      const { data, error } = await client.v2.jobs(toValue(params)).vendor.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.projects.post>[0]
            options?: Parameters<typeof client.v2.projects.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects.files>[0]>,
) {
  return ['v2', '/v2/projects/files/{fileId}', toValue(params)] as const
}

export function getV2ProjectsFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsFilesFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.projects
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsFilesFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.projects
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ProjectsFilesFileIdDownloadFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0]>,
) {
  return [
    'v2',
    '/v2/projects/files/{fileId}/download/{fileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2ProjectsFilesFileIdDownloadFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsFilesFileIdDownloadFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.projects
        .files(toValue(params))
        .download(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsFilesFileIdDownloadFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsFilesFileIdDownloadFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.projects
          .files(toValue(params))
          .download(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ProjectsForExternalIdExternalProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.projects)['for-external-id']>[0]>,
) {
  return ['v2', '/v2/projects/for-external-id/{externalProjectId}', toValue(params)] as const
}

export function getV2ProjectsForExternalIdExternalProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.projects)['for-external-id']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsForExternalIdExternalProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.projects['for-external-id'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.projects)['for-external-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsForExternalIdExternalProjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsForExternalIdExternalProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.projects['for-external-id'](toValue(params)).get({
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

export function getV2ProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}', toValue(params)] as const
}

export function getV2ProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2.projects(toValue(params)).addJob.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/catToolProject', toValue(params)] as const
}

export function getV2ProjectsProjectIdCatToolProjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['catToolProject']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdCatToolProjectQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .catToolProject.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdCatToolProjectQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdCatToolProjectQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .catToolProject.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ProjectsProjectIdClientContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/clientContacts', toValue(params)] as const
}

export function getV2ProjectsProjectIdClientContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdClientContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .clientContacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdClientContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdClientContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .clientContacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .clientContacts.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .clientDeadline.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .clientNotes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/customFields', toValue(params)] as const
}

export function getV2ProjectsProjectIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.projects>['customFields']>[0]>,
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
        .projects(toValue(params))
        .customFields(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.projects>['customFields']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/files', toValue(params)] as const
}

export function getV2ProjectsProjectIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2.projects(toValue(params)).files.add.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .files.addLink.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['files']['addLink']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/files/deliverable', toValue(params)] as const
}

export function getV2ProjectsProjectIdFilesDeliverableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdFilesDeliverableQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .files.deliverable.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdFilesDeliverableQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdFilesDeliverableQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .files.deliverable.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .files.upload.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['files']['upload']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/finance', toValue(params)] as const
}

export function getV2ProjectsProjectIdFinanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdFinanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdFinanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdFinanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .finance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .finance.payables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.projects>['finance']['payables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['finance']['payables']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0]
  >,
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
        .projects(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.projects>['finance']['receivables']
                >['delete']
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .internalNotes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/jobs', toValue(params)] as const
}

export function getV2ProjectsProjectIdJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdJobsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdJobsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdJobsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2.projects(toValue(params)).orderDate.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
) {
  return ['v2', '/v2/projects/{projectId}/process', toValue(params)] as const
}

export function getV2ProjectsProjectIdProcessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.projects>['process']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProjectsProjectIdProcessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .projects(toValue(params))
        .process.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProjectsProjectIdProcessQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ProjectsProjectIdProcessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .projects(toValue(params))
          .process.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .sourceLanguage.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .specialization.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2.projects(toValue(params)).status.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .targetLanguages.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2
        .projects(toValue(params))
        .vendorInstructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>) {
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
      const { data, error } = await client.v2.projects(toValue(params)).volume.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.quotes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.quotes.post>[0]
            options?: Parameters<typeof client.v2.quotes.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes.files>[0]>,
) {
  return ['v2', '/v2/quotes/files/{fileId}', toValue(params)] as const
}

export function getV2QuotesFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesFilesFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.quotes
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesFilesFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.quotes
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2QuotesFilesFileIdDownloadFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0]>,
) {
  return [
    'v2',
    '/v2/quotes/files/{fileId}/download/{fileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2QuotesFilesFileIdDownloadFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesFilesFileIdDownloadFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.quotes
        .files(toValue(params))
        .download(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesFilesFileIdDownloadFileNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesFilesFileIdDownloadFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.quotes
          .files(toValue(params))
          .download(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2QuotesQuoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
) {
  return ['v2', '/v2/quotes/{quoteId}', toValue(params)] as const
}

export function getV2QuotesQuoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesQuoteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2QuotesQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesQuoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2QuotesQuoteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .businessDays.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
) {
  return ['v2', '/v2/quotes/{quoteId}/clientContacts', toValue(params)] as const
}

export function getV2QuotesQuoteIdClientContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesQuoteIdClientContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .clientContacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesQuoteIdClientContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesQuoteIdClientContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .quotes(toValue(params))
          .clientContacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .clientContacts.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2.quotes(toValue(params)).clientNotes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
        .quotes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
) {
  return ['v2', '/v2/quotes/{quoteId}/customFields', toValue(params)] as const
}

export function getV2QuotesQuoteIdCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes>['customFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesQuoteIdCustomFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesQuoteIdCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesQuoteIdCustomFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .quotes(toValue(params))
          .customFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.quotes>['customFields']>[0]>,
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
        .quotes(toValue(params))
        .customFields(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.quotes>['customFields']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .expectedDeliveryDate.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2QuotesQuoteIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
) {
  return ['v2', '/v2/quotes/{quoteId}/files', toValue(params)] as const
}

export function getV2QuotesQuoteIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesQuoteIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesQuoteIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesQuoteIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .quotes(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2.quotes(toValue(params)).files.add.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .files.upload.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2QuotesQuoteIdFinanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
) {
  return ['v2', '/v2/quotes/{quoteId}/finance', toValue(params)] as const
}

export function getV2QuotesQuoteIdFinanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesQuoteIdFinanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .finance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesQuoteIdFinanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesQuoteIdFinanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .quotes(toValue(params))
          .finance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .finance.payables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0]
  >,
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
        .quotes(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0]
  >,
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
        .quotes(toValue(params))
        .finance.payables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .finance.receivables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0]
  >,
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
        .quotes(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0]
  >,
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
        .quotes(toValue(params))
        .finance.receivables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .internalNotes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2QuotesQuoteIdJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
) {
  return ['v2', '/v2/quotes/{quoteId}/jobs', toValue(params)] as const
}

export function getV2QuotesQuoteIdJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.quotes>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QuotesQuoteIdJobsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QuotesQuoteIdJobsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2QuotesQuoteIdJobsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .quotes(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2.quotes(toValue(params)).quoteExpiry.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .sourceLanguage.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .specialization.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2.quotes(toValue(params)).status.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .targetLanguages.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2
        .quotes(toValue(params))
        .vendorInstructions.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>) {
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
      const { data, error } = await client.v2.quotes(toValue(params)).volume.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
