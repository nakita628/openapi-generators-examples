import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAccountingCustomersInvoicesKey(
  options?: Parameters<typeof client.accounting.customers.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/invoices', keyArgs] as const
}

export function useGetAccountingCustomersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.customers.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.customers.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesKey() {
  return ['accounting', '/accounting/customers/invoices', 'POST'] as const
}

export function usePostAccountingCustomersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.customers.invoices.post>[0]
      options?: Parameters<typeof client.accounting.customers.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.customers.invoices.post>[0]
        options?: Parameters<typeof client.accounting.customers.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.customers.invoices.post>[0]
            options?: Parameters<typeof client.accounting.customers.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers.invoices.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesDocumentsKey() {
  return ['accounting', '/accounting/customers/invoices/documents', 'POST'] as const
}

export function usePostAccountingCustomersInvoicesDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.customers.invoices.documents.post>[0]
      options?: Parameters<typeof client.accounting.customers.invoices.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.customers.invoices.documents.post>[0]
        options?: Parameters<typeof client.accounting.customers.invoices.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.customers.invoices.documents.post>[0]
            options?: Parameters<typeof client.accounting.customers.invoices.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers.invoices.documents.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCustomersInvoicesIdsKey(
  options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/invoices/ids', keyArgs] as const
}

export function useGetAccountingCustomersInvoicesIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers.invoices.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoicesIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.customers.invoices.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers.invoices.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesSendRemindersKey() {
  return ['accounting', '/accounting/customers/invoices/sendReminders', 'POST'] as const
}

export function usePostAccountingCustomersInvoicesSendReminders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[0]
      options?: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesSendRemindersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.invoices.sendReminders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[0]
        options?: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[0]
            options?: Parameters<typeof client.accounting.customers.invoices.sendReminders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers.invoices.sendReminders.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCustomersInvoicesInvoiceIdKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/invoices/{invoiceId}', params, keyArgs] as const
}

export function useGetAccountingCustomersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingCustomersInvoicesInvoiceIdKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}', 'DELETE'] as const
}

export function useDeleteAccountingCustomersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingCustomersInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.invoices>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCustomersInvoicesInvoiceIdDatesKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/dates', params] as const
}

export function useGetAccountingCustomersInvoicesInvoiceIdDates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoicesInvoiceIdDates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['dates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingCustomersInvoicesInvoiceIdDocumentKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/document', params] as const
}

export function useGetAccountingCustomersInvoicesInvoiceIdDocument<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['document']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .document.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoicesInvoiceIdDocument<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['document']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .document.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesInvoiceIdDuplicateKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/duplicate', 'POST'] as const
}

export function usePostAccountingCustomersInvoicesInvoiceIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesInvoiceIdDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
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
              ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.invoices>['duplicate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesInvoiceIdDuplicateProFormaKey() {
  return [
    'accounting',
    '/accounting/customers/invoices/{invoiceId}/duplicate/proForma',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesInvoiceIdDuplicateProFormaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['duplicate']['proForma']['post']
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
                typeof client.accounting.customers.invoices
              >['duplicate']['proForma']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.accounting.customers.invoices
              >['duplicate']['proForma']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .duplicate.proForma.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCustomersInvoicesInvoiceIdPaymentTermsKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/paymentTerms', params] as const
}

export function useGetAccountingCustomersInvoicesInvoiceIdPaymentTerms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdPaymentTermsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .paymentTerms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoicesInvoiceIdPaymentTerms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdPaymentTermsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['paymentTerms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .paymentTerms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingCustomersInvoicesInvoiceIdPaymentsKey(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
) {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/payments', params] as const
}

export function useGetAccountingCustomersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['payments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.customers.invoices>['payments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersInvoicesInvoiceIdPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesInvoiceIdPaymentsKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/payments', 'POST'] as const
}

export function usePostAccountingCustomersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesInvoiceIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.customers.invoices>['payments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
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
              ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.invoices>['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountingCustomersInvoicesInvoiceIdSendReminderKey() {
  return ['accounting', '/accounting/customers/invoices/{invoiceId}/sendReminder', 'POST'] as const
}

export function usePostAccountingCustomersInvoicesInvoiceIdSendReminder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersInvoicesInvoiceIdSendReminderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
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
              ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.invoices>['sendReminder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers
          .invoices(params)
          .sendReminder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountingCustomersPaymentsPaymentIdKey() {
  return ['accounting', '/accounting/customers/payments/{paymentId}', 'DELETE'] as const
}

export function useDeleteAccountingCustomersPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingCustomersPaymentsPaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.customers.payments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.customers.payments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers
          .payments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingProvidersInvoicesKey(
  options?: Parameters<typeof client.accounting.providers.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/providers/invoices', keyArgs] as const
}

export function useGetAccountingProvidersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.providers.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingProvidersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.providers.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.accounting.providers.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingProvidersInvoicesKey() {
  return ['accounting', '/accounting/providers/invoices', 'POST'] as const
}

export function usePostAccountingProvidersInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.providers.invoices.post>[0]
      options?: Parameters<typeof client.accounting.providers.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingProvidersInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounting.providers.invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.providers.invoices.post>[0]
        options?: Parameters<typeof client.accounting.providers.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.providers.invoices.post>[0]
            options?: Parameters<typeof client.accounting.providers.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.providers.invoices.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingProvidersInvoicesIdsKey(
  options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/providers/invoices/ids', keyArgs] as const
}

export function useGetAccountingProvidersInvoicesIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers.invoices.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingProvidersInvoicesIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounting.providers.invoices.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.accounting.providers.invoices.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers.invoices.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingProvidersInvoicesInvoiceIdKey(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}', params] as const
}

export function useGetAccountingProvidersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingProvidersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingProvidersInvoicesInvoiceIdKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}', 'DELETE'] as const
}

export function useDeleteAccountingProvidersInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingProvidersInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.providers.invoices>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.invoices>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingProvidersInvoicesInvoiceIdDocumentKey(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/document', params] as const
}

export function useGetAccountingProvidersInvoicesInvoiceIdDocument<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['document']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesInvoiceIdDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .document.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingProvidersInvoicesInvoiceIdDocument<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['document']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesInvoiceIdDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['document']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .document.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingProvidersInvoicesInvoiceIdPaymentsKey(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
) {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/payments', params] as const
}

export function useGetAccountingProvidersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['payments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesInvoiceIdPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingProvidersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounting.providers.invoices>['payments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProvidersInvoicesInvoiceIdPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingProvidersInvoicesInvoiceIdPaymentsKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/payments', 'POST'] as const
}

export function usePostAccountingProvidersInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingProvidersInvoicesInvoiceIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['payments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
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
              ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.invoices>['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountingProvidersInvoicesInvoiceIdSendKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/send', 'POST'] as const
}

export function usePostAccountingProvidersInvoicesInvoiceIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingProvidersInvoicesInvoiceIdSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['send']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['send']['post']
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
              ReturnType<typeof client.accounting.providers.invoices>['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.invoices>['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountingProvidersInvoicesInvoiceIdStatusKey() {
  return ['accounting', '/accounting/providers/invoices/{invoiceId}/status', 'POST'] as const
}

export function usePostAccountingProvidersInvoicesInvoiceIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['status']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingProvidersInvoicesInvoiceIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounting.providers.invoices>['status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['status']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounting.providers.invoices>['status']['post']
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
              ReturnType<typeof client.accounting.providers.invoices>['status']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.invoices>['status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.providers
          .invoices(params)
          .status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountingProvidersPaymentsPaymentIdKey() {
  return ['accounting', '/accounting/providers/payments/{paymentId}', 'DELETE'] as const
}

export function useDeleteAccountingProvidersPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.providers.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingProvidersPaymentsPaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.providers.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.providers.payments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounting.providers.payments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.providers
          .payments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserKey(options?: Parameters<typeof client.browser.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser', keyArgs] as const
}

export function useGetBrowser<
  TError = Exclude<Awaited<ReturnType<typeof client.browser.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.browser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowser<
  TError = Exclude<Awaited<ReturnType<typeof client.browser.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.browser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.browser.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrowserCsvKey(options?: Parameters<typeof client.browser.csv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/csv', keyArgs] as const
}

export function useGetBrowserCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.browser.csv.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.browser.csv.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserCsvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.browser.csv.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.browser.csv.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserCsvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.browser.csv.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrowserViewsDetailsForClassNameKey(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/views/details/for/{className}', params, keyArgs] as const
}

export function useGetBrowserViewsDetailsForClassName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsDetailsForClassNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views.details.for(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsDetailsForClassName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views.details.for>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsDetailsForClassNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.details.for>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views.details.for(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrowserViewsDetailsForClassNameViewIdKey(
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

export function useGetBrowserViewsDetailsForClassNameViewId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsDetailsForClassNameViewIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views.details
          .for(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsDetailsForClassNameViewId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsDetailsForClassNameViewIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views.details
          .for(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBrowserViewsDetailsForClassNameViewIdKey() {
  return ['browser', '/browser/views/details/for/{className}/{viewId}', 'POST'] as const
}

export function usePostBrowserViewsDetailsForClassNameViewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.details.for>[0],
  params2: Parameters<ReturnType<typeof client.browser.views.details.for>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBrowserViewsDetailsForClassNameViewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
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
              ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.browser.views.details.for>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.browser.views.details
          .for(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsForClassNameKey(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browser', '/browser/views/for/{className}', params, keyArgs] as const
}

export function useGetBrowserViewsForClassName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsForClassNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views.for(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsForClassName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views.for>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsForClassNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views.for(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBrowserViewsForClassNameKey() {
  return ['browser', '/browser/views/for/{className}', 'POST'] as const
}

export function usePostBrowserViewsForClassName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views.for>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views.for>['post']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views.for>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBrowserViewsForClassNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views.for>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views.for>['post']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views.for>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views.for>['post']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views.for>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser.views.for(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdKey(params: Parameters<typeof client.browser.views>[0]) {
  return ['browser', '/browser/views/{viewId}', params] as const
}

export function useGetBrowserViewsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdKey() {
  return ['browser', '/browser/views/{viewId}', 'PUT'] as const
}

export function usePutBrowserViewsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['put']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser.views(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBrowserViewsViewIdKey() {
  return ['browser', '/browser/views/{viewId}', 'DELETE'] as const
}

export function useDeleteBrowserViewsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.browser.views>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBrowserViewsViewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.browser.views>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.browser.views>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser.views(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdColumnsKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/columns', params] as const
}

export function useGetBrowserViewsViewIdColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['columns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['columns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdColumnsKey() {
  return ['browser', '/browser/views/{viewId}/columns', 'PUT'] as const
}

export function usePutBrowserViewsViewIdColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdColumnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['columns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['columns']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .columns.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBrowserViewsViewIdColumnsColumnNameKey() {
  return ['browser', '/browser/views/{viewId}/columns/{columnName}', 'DELETE'] as const
}

export function useDeleteBrowserViewsViewIdColumnsColumnName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBrowserViewsViewIdColumnsColumnNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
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
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .columns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdColumnsColumnNameSettingsKey(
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

export function useGetBrowserViewsViewIdColumnsColumnNameSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdColumnsColumnNameSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser
          .views(params)
          .columns(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdColumnsColumnNameSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdColumnsColumnNameSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser
          .views(params)
          .columns(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdColumnsColumnNameSettingsKey() {
  return ['browser', '/browser/views/{viewId}/columns/{columnName}/settings', 'PUT'] as const
}

export function usePutBrowserViewsViewIdColumnsColumnNameSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['columns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdColumnsColumnNameSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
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
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.browser.views>['columns']>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .columns(params2)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdFilterKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/filter', params] as const
}

export function useGetBrowserViewsViewIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['filter']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdFilterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).filter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['filter']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdFilterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).filter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdFilterKey() {
  return ['browser', '/browser/views/{viewId}/filter', 'PUT'] as const
}

export function usePutBrowserViewsViewIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['filter']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['filter']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser.views(params).filter.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdFilterFilterPropertyKey() {
  return ['browser', '/browser/views/{viewId}/filter/{filterProperty}', 'PUT'] as const
}

export function usePutBrowserViewsViewIdFilterFilterProperty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  params2: Parameters<ReturnType<typeof client.browser.views>['filter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdFilterFilterPropertyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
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
              ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.browser.views>['filter']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .filter(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdOrderKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/order', params] as const
}

export function useGetBrowserViewsViewIdOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['order']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdOrderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['order']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdOrderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdOrderKey() {
  return ['browser', '/browser/views/{viewId}/order', 'PUT'] as const
}

export function usePutBrowserViewsViewIdOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['order']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['order']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser.views(params).order.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdPermissionsKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/permissions', params] as const
}

export function useGetBrowserViewsViewIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdPermissionsKey() {
  return ['browser', '/browser/views/{viewId}/permissions', 'PUT'] as const
}

export function usePutBrowserViewsViewIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['permissions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['permissions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .permissions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdSettingsKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/settings', params] as const
}

export function useGetBrowserViewsViewIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdSettingsKey() {
  return ['browser', '/browser/views/{viewId}/settings', 'PUT'] as const
}

export function usePutBrowserViewsViewIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.browser.views>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrowserViewsViewIdSettingsLocalKey(
  params: Parameters<typeof client.browser.views>[0],
) {
  return ['browser', '/browser/views/{viewId}/settings/local', params] as const
}

export function useGetBrowserViewsViewIdSettingsLocal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdSettingsLocalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).settings.local.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowserViewsViewIdSettingsLocal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowserViewsViewIdSettingsLocalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browser.views(params).settings.local.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBrowserViewsViewIdSettingsLocalKey() {
  return ['browser', '/browser/views/{viewId}/settings/local', 'PUT'] as const
}

export function usePutBrowserViewsViewIdSettingsLocal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.browser.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBrowserViewsViewIdSettingsLocalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.browser.views>['settings']['local']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[0]
        options?: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.browser.views>['settings']['local']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.browser.views>['settings']['local']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.browser
          .views(params)
          .settings.local.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersKey(options?: Parameters<typeof client.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers', keyArgs] as const
}

export function useGetCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomersKey() {
  return ['customers', '/customers', 'POST'] as const
}

export function usePostCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.customers.post>[0]
      options?: Parameters<typeof client.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.customers.post>[0]
        options?: Parameters<typeof client.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.customers.post>[0]
            options?: Parameters<typeof client.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersIdsKey(options?: Parameters<typeof client.customers.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/ids', keyArgs] as const
}

export function useGetCustomersIds<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersIds<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.customers.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomersPersonsKey() {
  return ['customers', '/customers/persons', 'POST'] as const
}

export function usePostCustomersPersons<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.persons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.customers.persons.post>[0]
      options?: Parameters<typeof client.customers.persons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersPersonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.customers.persons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.customers.persons.post>[0]
        options?: Parameters<typeof client.customers.persons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.customers.persons.post>[0]
            options?: Parameters<typeof client.customers.persons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers.persons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomersPersonsAccessTokenKey() {
  return ['customers', '/customers/persons/accessToken', 'POST'] as const
}

export function usePostCustomersPersonsAccessToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.customers.persons.accessToken.post>[0]
      options?: Parameters<typeof client.customers.persons.accessToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersPersonsAccessTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.customers.persons.accessToken.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.customers.persons.accessToken.post>[0]
        options?: Parameters<typeof client.customers.persons.accessToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.customers.persons.accessToken.post>[0]
            options?: Parameters<typeof client.customers.persons.accessToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers.persons.accessToken.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersPersonsIdsKey(
  options?: Parameters<typeof client.customers.persons.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/persons/ids', keyArgs] as const
}

export function useGetCustomersPersonsIds<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.persons.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.persons.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.persons.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersPersonsIds<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.persons.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.persons.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.persons.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.customers.persons.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.persons.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersPersonsPersonIdKey(
  params: Parameters<typeof client.customers.persons>[0],
) {
  return ['customers', '/customers/persons/{personId}', params] as const
}

export function useGetCustomersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers.persons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsPersonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.persons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers.persons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsPersonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.persons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersPersonsPersonIdKey() {
  return ['customers', '/customers/persons/{personId}', 'PUT'] as const
}

export function usePutCustomersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers.persons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersPersonsPersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers.persons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers.persons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers.persons>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers.persons(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersPersonsPersonIdKey() {
  return ['customers', '/customers/persons/{personId}', 'DELETE'] as const
}

export function useDeleteCustomersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersPersonsPersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.customers.persons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers.persons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersPersonsPersonIdContactKey(
  params: Parameters<typeof client.customers.persons>[0],
) {
  return ['customers', '/customers/persons/{personId}/contact', params] as const
}

export function useGetCustomersPersonsPersonIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsPersonIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.persons(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersPersonsPersonIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsPersonIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.persons(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersPersonsPersonIdContactKey() {
  return ['customers', '/customers/persons/{personId}/contact', 'PUT'] as const
}

export function usePutCustomersPersonsPersonIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersPersonsPersonIdContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['contact']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers.persons>['contact']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers
          .persons(params)
          .contact.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersPersonsPersonIdCustomFieldsKey(
  params: Parameters<typeof client.customers.persons>[0],
) {
  return ['customers', '/customers/persons/{personId}/customFields', params] as const
}

export function useGetCustomersPersonsPersonIdCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsPersonIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers
          .persons(params)
          .customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersPersonsPersonIdCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersPersonsPersonIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers
          .persons(params)
          .customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersPersonsPersonIdCustomFieldsKey() {
  return ['customers', '/customers/persons/{personId}/customFields', 'PUT'] as const
}

export function usePutCustomersPersonsPersonIdCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.persons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersPersonsPersonIdCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.persons>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers.persons>['customFields']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.customers.persons>['customFields']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.customers
          .persons(params)
          .customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersPriceListsPriceListIdKey() {
  return ['customers', '/customers/priceLists/{priceListId}', 'DELETE'] as const
}

export function useDeleteCustomersPriceListsPriceListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers.priceLists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersPriceListsPriceListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers.priceLists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.customers.priceLists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers
          .priceLists(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customerId}', params, keyArgs] as const
}

export function useGetCustomersCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdKey() {
  return ['customers', '/customers/{customerId}', 'PUT'] as const
}

export function usePutCustomersCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersCustomerIdKey() {
  return ['customers', '/customers/{customerId}', 'DELETE'] as const
}

export function useDeleteCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdAddressKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/address', params] as const
}

export function useGetCustomersCustomerIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['address']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['address']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdAddressKey() {
  return ['customers', '/customers/{customerId}/address', 'PUT'] as const
}

export function usePutCustomersCustomerIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['address']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['address']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['address']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['address']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['address']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['address']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['address']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).address.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdCategoriesKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/categories', params] as const
}

export function useGetCustomersCustomerIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdCategoriesKey() {
  return ['customers', '/customers/{customerId}/categories', 'PUT'] as const
}

export function usePutCustomersCustomerIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['categories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['categories']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['categories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['categories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['categories']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['categories']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['categories']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdContactKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/contact', params] as const
}

export function useGetCustomersCustomerIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdContactKey() {
  return ['customers', '/customers/{customerId}/contact', 'PUT'] as const
}

export function usePutCustomersCustomerIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['contact']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['contact']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['contact']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['contact']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['contact']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['contact']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['contact']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).contact.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdCorrespondenceAddressKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/correspondenceAddress', params] as const
}

export function useGetCustomersCustomerIdCorrespondenceAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCorrespondenceAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .correspondenceAddress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdCorrespondenceAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCorrespondenceAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .correspondenceAddress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdCorrespondenceAddressKey() {
  return ['customers', '/customers/{customerId}/correspondenceAddress', 'PUT'] as const
}

export function usePutCustomersCustomerIdCorrespondenceAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdCorrespondenceAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['correspondenceAddress']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['correspondenceAddress']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.customers>['correspondenceAddress']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .correspondenceAddress.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdCustomFieldsKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/customFields', params] as const
}

export function useGetCustomersCustomerIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdCustomFieldsKey() {
  return ['customers', '/customers/{customerId}/customFields', 'PUT'] as const
}

export function usePutCustomersCustomerIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['customFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdCustomFieldsCustomFieldKeyKey(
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

export function useGetCustomersCustomerIdCustomFieldsCustomFieldKey<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCustomFieldsCustomFieldKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .customFields(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdCustomFieldsCustomFieldKey<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdCustomFieldsCustomFieldKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .customFields(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdCustomFieldsCustomFieldKeyKey() {
  return ['customers', '/customers/{customerId}/customFields/{customFieldKey}', 'PUT'] as const
}

export function usePutCustomersCustomerIdCustomFieldsCustomFieldKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['customFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdCustomFieldsCustomFieldKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.customers>['customFields']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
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
              ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['customFields']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .customFields(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersCustomerIdIndustriesKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{customerId}/industries', params] as const
}

export function useGetCustomersCustomerIdIndustries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['industries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdIndustriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).industries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersCustomerIdIndustries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['industries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersCustomerIdIndustriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).industries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersCustomerIdIndustriesKey() {
  return ['customers', '/customers/{customerId}/industries', 'PUT'] as const
}

export function usePutCustomersCustomerIdIndustries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['industries']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['industries']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersCustomerIdIndustriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['industries']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['industries']['put']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['industries']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['industries']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['industries']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).industries.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDictionariesActiveKey() {
  return ['dictionaries', '/dictionaries/active'] as const
}

export function useGetDictionariesActive<
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.active.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dictionaries.active.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dictionaries.active.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDictionariesActiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dictionaries.active.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDictionariesActive<
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.active.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dictionaries.active.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dictionaries.active.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDictionariesActiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dictionaries.active.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDictionariesAllKey() {
  return ['dictionaries', '/dictionaries/all'] as const
}

export function useGetDictionariesAll<
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dictionaries.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDictionariesAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDictionariesAll<
  TError = Exclude<Awaited<ReturnType<typeof client.dictionaries.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dictionaries.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDictionariesAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dictionaries.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDictionariesCurrencyIsoCodeExchangeRateKey(
  params: Parameters<typeof client.dictionaries.currency>[0],
) {
  return ['dictionaries', '/dictionaries/currency/{isoCode}/exchangeRate', params] as const
}

export function useGetDictionariesCurrencyIsoCodeExchangeRate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesCurrencyIsoCodeExchangeRateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries
          .currency(params)
          .exchangeRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDictionariesCurrencyIsoCodeExchangeRate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesCurrencyIsoCodeExchangeRateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries
          .currency(params)
          .exchangeRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDictionariesCurrencyIsoCodeExchangeRateKey() {
  return ['dictionaries', '/dictionaries/currency/{isoCode}/exchangeRate', 'POST'] as const
}

export function usePostDictionariesCurrencyIsoCodeExchangeRate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries.currency>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDictionariesCurrencyIsoCodeExchangeRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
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
              ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.dictionaries.currency>['exchangeRate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dictionaries
          .currency(params)
          .exchangeRate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDictionariesTypeActiveKey(
  params: Parameters<typeof client.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dictionaries', '/dictionaries/{type}/active', params, keyArgs] as const
}

export function useGetDictionariesTypeActive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesTypeActiveKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries(params).active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDictionariesTypeActive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dictionaries>['active']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesTypeActiveKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['active']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries(params).active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDictionariesTypeAllKey(
  params: Parameters<typeof client.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dictionaries', '/dictionaries/{type}/all', params, keyArgs] as const
}

export function useGetDictionariesTypeAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesTypeAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries(params).all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDictionariesTypeAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dictionaries>['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesTypeAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dictionaries>['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries(params).all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDictionariesTypeIdKey(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
) {
  return ['dictionaries', '/dictionaries/{type}/{id}', params, params2] as const
}

export function useGetDictionariesTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.dictionaries>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDictionariesTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dictionaries>[0],
  params2: Parameters<ReturnType<typeof client.dictionaries>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.dictionaries>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDictionariesTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dictionaries>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dictionaries(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesKey() {
  return ['files', '/files', 'POST'] as const
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.files.post>[0]
        options?: Parameters<typeof client.files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobsJobIdKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function useGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutJobsJobIdDatesKey() {
  return ['jobs', '/jobs/{jobId}/dates', 'PUT'] as const
}

export function usePutJobsJobIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobsJobIdDatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['dates']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).dates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobsJobIdFilesKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}/files', params] as const
}

export function useGetJobsJobIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostJobsJobIdFilesOutputKey() {
  return ['jobs', '/jobs/{jobId}/files/output', 'POST'] as const
}

export function usePostJobsJobIdFilesOutput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobsJobIdFilesOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['files']['output']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['files']['output']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).files.output.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobsJobIdFilesFileIdKey(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
) {
  return ['jobs', '/jobs/{jobId}/files/{fileId}', params, params2] as const
}

export function useGetJobsJobIdFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).files(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobIdFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).files(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutJobsJobIdInstructionsKey() {
  return ['jobs', '/jobs/{jobId}/instructions', 'PUT'] as const
}

export function usePutJobsJobIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobsJobIdInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['instructions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).instructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutJobsJobIdStatusKey() {
  return ['jobs', '/jobs/{jobId}/status', 'PUT'] as const
}

export function usePutJobsJobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobsJobIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutJobsJobIdVendorKey() {
  return ['jobs', '/jobs/{jobId}/vendor', 'PUT'] as const
}

export function usePutJobsJobIdVendor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobsJobIdVendorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['vendor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['vendor']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).vendor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLicenseKey() {
  return ['license', '/license'] as const
}

export function useGetLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.license.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLicenseKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.license.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.license.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLicenseKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.license.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLicenseRefreshKey() {
  return ['license', '/license/refresh', 'POST'] as const
}

export function usePostLicenseRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.license.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.license.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.license.refresh.post>[0]
      options?: Parameters<typeof client.license.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLicenseRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.license.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.license.refresh.post>[0]
        options?: Parameters<typeof client.license.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.license.refresh.post>[0]
            options?: Parameters<typeof client.license.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.license.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMacrosMacroIdRunKey() {
  return ['macros', '/macros/{macroId}/run', 'POST'] as const
}

export function usePostMacrosMacroIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.macros>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.macros>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.macros>['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMacrosMacroIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.macros>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.macros>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.macros>['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.macros>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.macros>['run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.macros(params).run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.projects.post>[0]
        options?: Parameters<typeof client.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsFilesFileIdDownloadKey(
  params: Parameters<typeof client.projects.files>[0],
) {
  return ['projects', '/projects/files/{fileId}/download', params] as const
}

export function useGetProjectsFilesFileIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects.files>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsFilesFileIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.files(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsFilesFileIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects.files>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsFilesFileIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects.files>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.files(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsIdsKey(options?: Parameters<typeof client.projects.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/ids', keyArgs] as const
}

export function useGetProjectsIds<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsIds<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.projects.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}', params, keyArgs] as const
}

export function useGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdKey() {
  return ['projects', '/projects/{projectId}', 'DELETE'] as const
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdContactsKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/contacts', params] as const
}

export function useGetProjectsProjectIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdContactsKey() {
  return ['projects', '/projects/{projectId}/contacts', 'PUT'] as const
}

export function usePutProjectsProjectIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['contacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['contacts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).contacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdCustomFieldsKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/customFields', params] as const
}

export function useGetProjectsProjectIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdCustomFieldsKey() {
  return ['projects', '/projects/{projectId}/customFields', 'PUT'] as const
}

export function usePutProjectsProjectIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['customFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdDatesKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/dates', params] as const
}

export function useGetProjectsProjectIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdDatesKey() {
  return ['projects', '/projects/{projectId}/dates', 'PUT'] as const
}

export function usePutProjectsProjectIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['dates']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdDatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['dates']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['dates']['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['dates']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).dates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdFinanceKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/finance', params] as const
}

export function useGetProjectsProjectIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdFinancePayablesKey() {
  return ['projects', '/projects/{projectId}/finance/payables', 'POST'] as const
}

export function usePostProjectsProjectIdFinancePayables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdFinancePayablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['finance']['payables']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['finance']['payables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .finance.payables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProjectsProjectIdFinancePayablesPayableIdKey() {
  return ['projects', '/projects/{projectId}/finance/payables/{payableId}', 'PUT'] as const
}

export function usePutProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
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
              ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .finance.payables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdFinancePayablesPayableIdKey() {
  return ['projects', '/projects/{projectId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['finance']['payables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .finance.payables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdFinanceReceivablesKey() {
  return ['projects', '/projects/{projectId}/finance/receivables', 'POST'] as const
}

export function usePostProjectsProjectIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['finance']['receivables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.projects>['finance']['receivables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdFinanceReceivablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['finance']['receivables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.projects>['finance']['receivables']['post']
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
              ReturnType<typeof client.projects>['finance']['receivables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['finance']['receivables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .finance.receivables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProjectsProjectIdFinanceReceivablesReceivableIdKey() {
  return ['projects', '/projects/{projectId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function usePutProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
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
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .finance.receivables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdFinanceReceivablesReceivableIdKey() {
  return ['projects', '/projects/{projectId}/finance/receivables/{receivableId}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['finance']['receivables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .finance.receivables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdInstructionsKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/instructions', params] as const
}

export function useGetProjectsProjectIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['instructions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdInstructionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).instructions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['instructions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdInstructionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).instructions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdInstructionsKey() {
  return ['projects', '/projects/{projectId}/instructions', 'PUT'] as const
}

export function usePutProjectsProjectIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['instructions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .instructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdLanguageCombinationsKey() {
  return ['projects', '/projects/{projectId}/languageCombinations', 'POST'] as const
}

export function usePostProjectsProjectIdLanguageCombinations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdLanguageCombinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['languageCombinations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['languageCombinations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['languageCombinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .languageCombinations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdTasksKey() {
  return ['projects', '/projects/{projectId}/tasks', 'POST'] as const
}

export function usePostProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvidersIdsKey(options?: Parameters<typeof client.providers.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/ids', keyArgs] as const
}

export function useGetProvidersIds<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersIds<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.providers.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersPersonsIdsKey(
  options?: Parameters<typeof client.providers.persons.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/persons/ids', keyArgs] as const
}

export function useGetProvidersPersonsIds<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.persons.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.persons.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.persons.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.persons.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersPersonsIds<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.persons.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.persons.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.persons.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.providers.persons.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.persons.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersPersonsPersonIdKey(
  params: Parameters<typeof client.providers.persons>[0],
) {
  return ['providers', '/providers/persons/{personId}', params] as const
}

export function useGetProvidersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers.persons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsPersonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.persons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers.persons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsPersonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.persons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProvidersPersonsPersonIdKey() {
  return ['providers', '/providers/persons/{personId}', 'DELETE'] as const
}

export function useDeleteProvidersPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProvidersPersonsPersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.providers.persons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.providers.persons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvidersPersonsPersonIdContactKey(
  params: Parameters<typeof client.providers.persons>[0],
) {
  return ['providers', '/providers/persons/{personId}/contact', params] as const
}

export function useGetProvidersPersonsPersonIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers.persons>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsPersonIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.persons(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersPersonsPersonIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers.persons>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsPersonIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.persons(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersPersonsPersonIdCustomFieldsKey(
  params: Parameters<typeof client.providers.persons>[0],
) {
  return ['providers', '/providers/persons/{personId}/customFields', params] as const
}

export function useGetProvidersPersonsPersonIdCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers.persons>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsPersonIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers
          .persons(params)
          .customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersPersonsPersonIdCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers.persons>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersPersonsPersonIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.persons>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers
          .persons(params)
          .customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProvidersPersonsPersonIdNotificationInvitationKey() {
  return ['providers', '/providers/persons/{personId}/notification/invitation', 'POST'] as const
}

export function usePostProvidersPersonsPersonIdNotificationInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers.persons>['notification']['invitation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.persons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvidersPersonsPersonIdNotificationInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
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
              ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.providers.persons>['notification']['invitation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.providers
          .persons(params)
          .notification.invitation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProvidersPriceListsPriceListIdKey() {
  return ['providers', '/providers/priceLists/{priceListId}', 'DELETE'] as const
}

export function useDeleteProvidersPriceListsPriceListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers.priceLists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProvidersPriceListsPriceListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers.priceLists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.providers.priceLists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.providers
          .priceLists(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvidersProviderIdKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{providerId}', params, keyArgs] as const
}

export function useGetProvidersProviderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProvidersProviderIdKey() {
  return ['providers', '/providers/{providerId}', 'DELETE'] as const
}

export function useDeleteProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProvidersProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.providers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvidersProviderIdAddressKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/address', params] as const
}

export function useGetProvidersProviderIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['address']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['address']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['address']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderIdCompetenciesKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/competencies', params] as const
}

export function useGetProvidersProviderIdCompetencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['competencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdCompetenciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).competencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderIdCompetencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['competencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdCompetenciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['competencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).competencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderIdContactKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/contact', params] as const
}

export function useGetProvidersProviderIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['contact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdContactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['contact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderIdCorrespondenceAddressKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/correspondenceAddress', params] as const
}

export function useGetProvidersProviderIdCorrespondenceAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['correspondenceAddress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdCorrespondenceAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .providers(params)
          .correspondenceAddress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderIdCorrespondenceAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['correspondenceAddress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdCorrespondenceAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['correspondenceAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .providers(params)
          .correspondenceAddress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderIdCustomFieldsKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{providerId}/customFields', params] as const
}

export function useGetProvidersProviderIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProvidersProviderIdNotificationInvitationKey() {
  return ['providers', '/providers/{providerId}/notification/invitation', 'POST'] as const
}

export function usePostProvidersProviderIdNotificationInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.providers>['notification']['invitation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.providers>['notification']['invitation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvidersProviderIdNotificationInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.providers>['notification']['invitation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.providers>['notification']['invitation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.providers>['notification']['invitation']['post']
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
              ReturnType<typeof client.providers>['notification']['invitation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.providers>['notification']['invitation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .providers(params)
          .notification.invitation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesIdsKey(options?: Parameters<typeof client.quotes.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/ids', keyArgs] as const
}

export function useGetQuotesIds<
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quotes.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesIds<
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.ids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quotes.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quotes.ids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesQuoteIdKey(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/{quoteId}', params, keyArgs] as const
}

export function useGetQuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteQuotesQuoteIdKey() {
  return ['quotes', '/quotes/{quoteId}', 'DELETE'] as const
}

export function useDeleteQuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quotes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuotesQuoteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quotes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.quotes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.quotes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesQuoteIdConfirmationSendKey() {
  return ['quotes', '/quotes/{quoteId}/confirmation/send', 'POST'] as const
}

export function usePostQuotesQuoteIdConfirmationSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIdConfirmationSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['confirmation']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.quotes>['confirmation']['send']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.quotes>['confirmation']['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .confirmation.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesQuoteIdCustomFieldsKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/customFields', params] as const
}

export function useGetQuotesQuoteIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuotesQuoteIdCustomFieldsKey() {
  return ['quotes', '/quotes/{quoteId}/customFields', 'PUT'] as const
}

export function usePutQuotesQuoteIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesQuoteIdCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotes>['customFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotes(params).customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesQuoteIdDatesKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/dates', params] as const
}

export function useGetQuotesQuoteIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesQuoteIdFinanceKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/finance', params] as const
}

export function useGetQuotesQuoteIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuotesQuoteIdFinancePayablesKey() {
  return ['quotes', '/quotes/{quoteId}/finance/payables', 'POST'] as const
}

export function usePostQuotesQuoteIdFinancePayables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIdFinancePayablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotes>['finance']['payables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .finance.payables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutQuotesQuoteIdFinancePayablesPayableIdKey() {
  return ['quotes', '/quotes/{quoteId}/finance/payables/{payableId}', 'PUT'] as const
}

export function usePutQuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesQuoteIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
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
              ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .finance.payables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuotesQuoteIdFinancePayablesPayableIdKey() {
  return ['quotes', '/quotes/{quoteId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function useDeleteQuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuotesQuoteIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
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
              ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.quotes>['finance']['payables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .finance.payables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesQuoteIdFinanceReceivablesKey() {
  return ['quotes', '/quotes/{quoteId}/finance/receivables', 'POST'] as const
}

export function usePostQuotesQuoteIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIdFinanceReceivablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.quotes>['finance']['receivables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .finance.receivables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutQuotesQuoteIdFinanceReceivablesReceivableIdKey() {
  return ['quotes', '/quotes/{quoteId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function usePutQuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesQuoteIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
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
              ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .finance.receivables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuotesQuoteIdFinanceReceivablesReceivableIdKey() {
  return ['quotes', '/quotes/{quoteId}/finance/receivables/{receivableId}', 'DELETE'] as const
}

export function useDeleteQuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  params2: Parameters<ReturnType<typeof client.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuotesQuoteIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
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
              ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.quotes>['finance']['receivables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .finance.receivables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesQuoteIdInstructionsKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{quoteId}/instructions', params] as const
}

export function useGetQuotesQuoteIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['instructions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdInstructionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).instructions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['instructions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIdInstructionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).instructions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuotesQuoteIdInstructionsKey() {
  return ['quotes', '/quotes/{quoteId}/instructions', 'PUT'] as const
}

export function usePutQuotesQuoteIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesQuoteIdInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotes>['instructions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotes(params).instructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesQuoteIdLanguageCombinationsKey() {
  return ['quotes', '/quotes/{quoteId}/languageCombinations', 'POST'] as const
}

export function usePostQuotesQuoteIdLanguageCombinations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIdLanguageCombinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['languageCombinations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotes>['languageCombinations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.quotes>['languageCombinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotes(params)
          .languageCombinations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesQuoteIdStartKey() {
  return ['quotes', '/quotes/{quoteId}/start', 'POST'] as const
}

export function usePostQuotesQuoteIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotes>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotes(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesQuoteIdTasksKey() {
  return ['quotes', '/quotes/{quoteId}/tasks', 'POST'] as const
}

export function usePostQuotesQuoteIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotes>['tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotes(params).tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportsExportXmlKey() {
  return ['reports', '/reports/export/xml', 'POST'] as const
}

export function usePostReportsExportXml<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.export.xml.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.export.xml.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reports.export.xml.post>[0]
      options?: Parameters<typeof client.reports.export.xml.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsExportXmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reports.export.xml.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reports.export.xml.post>[0]
        options?: Parameters<typeof client.reports.export.xml.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reports.export.xml.post>[0]
            options?: Parameters<typeof client.reports.export.xml.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports.export.xml.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportsImportXmlKey() {
  return ['reports', '/reports/import/xml', 'POST'] as const
}

export function usePostReportsImportXml<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.import.xml.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.import.xml.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reports.import.xml.post>[0]
      options?: Parameters<typeof client.reports.import.xml.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsImportXmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reports.import.xml.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reports.import.xml.post>[0]
        options?: Parameters<typeof client.reports.import.xml.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reports.import.xml.post>[0]
            options?: Parameters<typeof client.reports.import.xml.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports.import.xml.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteReportsReportIdKey() {
  return ['reports', '/reports/{reportId}', 'DELETE'] as const
}

export function useDeleteReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReportsReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportsReportIdDuplicateKey() {
  return ['reports', '/reports/{reportId}/duplicate', 'POST'] as const
}

export function usePostReportsReportIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsReportIdDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.reports>['duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports(params).duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutReportsReportIdPreferredKey() {
  return ['reports', '/reports/{reportId}/preferred', 'PUT'] as const
}

export function usePutReportsReportIdPreferred<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[0]
        options?: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutReportsReportIdPreferredKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['preferred']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[0]
        options?: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[0]
            options?: Parameters<ReturnType<typeof client.reports>['preferred']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports(params).preferred.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsReportIdResultCsvKey(params: Parameters<typeof client.reports>[0]) {
  return ['reports', '/reports/{reportId}/result/csv', params] as const
}

export function useGetReportsReportIdResultCsv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports>['result']['csv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIdResultCsvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports(params).result.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsReportIdResultCsv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports>['result']['csv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIdResultCsvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports(params).result.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsReportIdResultPrinterFriendlyKey(
  params: Parameters<typeof client.reports>[0],
) {
  return ['reports', '/reports/{reportId}/result/printerFriendly', params] as const
}

export function useGetReportsReportIdResultPrinterFriendly<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIdResultPrinterFriendlyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .reports(params)
          .result.printerFriendly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsReportIdResultPrinterFriendly<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIdResultPrinterFriendlyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports>['result']['printerFriendly']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .reports(params)
          .result.printerFriendly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServicesActiveKey(
  options?: Parameters<typeof client.services.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/active', keyArgs] as const
}

export function useGetServicesActive<
  TError = Exclude<Awaited<ReturnType<typeof client.services.active.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.services.active.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServicesActiveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.services.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServicesActive<
  TError = Exclude<Awaited<ReturnType<typeof client.services.active.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.services.active.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServicesActiveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.services.active.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.services.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServicesAllKey(options?: Parameters<typeof client.services.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/all', keyArgs] as const
}

export function useGetServicesAll<
  TError = Exclude<Awaited<ReturnType<typeof client.services.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.services.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServicesAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.services.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServicesAll<
  TError = Exclude<Awaited<ReturnType<typeof client.services.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.services.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServicesAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.services.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.services.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubscriptionKey() {
  return ['subscription', '/subscription'] as const
}

export function useGetSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSubscriptionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSubscriptionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubscriptionKey() {
  return ['subscription', '/subscription', 'POST'] as const
}

export function usePostSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subscription.post>[0]
      options?: Parameters<typeof client.subscription.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subscription.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subscription.post>[0]
        options?: Parameters<typeof client.subscription.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subscription.post>[0]
            options?: Parameters<typeof client.subscription.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscription.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionSupportsKey() {
  return ['subscription', '/subscription/supports'] as const
}

export function useGetSubscriptionSupports<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.supports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.supports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscription.supports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionSupportsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.subscription.supports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscription.supports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionSupports<
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.supports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscription.supports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscription.supports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionSupportsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.subscription.supports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscription.supports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSubscriptionSubscriptionIdKey() {
  return ['subscription', '/subscription/{subscriptionId}', 'DELETE'] as const
}

export function useDeleteSubscriptionSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscription>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subscription>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subscription>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubscriptionSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscription>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subscription>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subscription>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subscription>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subscription>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscription(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksTaskIdKey() {
  return ['tasks', '/tasks/{taskId}', 'DELETE'] as const
}

export function useDeleteTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTasksTaskIdClientTaskPONumberKey() {
  return ['tasks', '/tasks/{taskId}/clientTaskPONumber', 'PUT'] as const
}

export function usePutTasksTaskIdClientTaskPONumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdClientTaskPONumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['clientTaskPONumber']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .clientTaskPONumber.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdContactsKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/contacts', params] as const
}

export function useGetTasksTaskIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksTaskIdContactsKey() {
  return ['tasks', '/tasks/{taskId}/contacts', 'PUT'] as const
}

export function usePutTasksTaskIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['contacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['contacts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).contacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdCustomFieldsKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/customFields', params] as const
}

export function useGetTasksTaskIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksTaskIdCustomFieldsKey() {
  return ['tasks', '/tasks/{taskId}/customFields', 'PUT'] as const
}

export function usePutTasksTaskIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['customFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdDatesKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/dates', params] as const
}

export function useGetTasksTaskIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksTaskIdDatesKey() {
  return ['tasks', '/tasks/{taskId}/dates', 'PUT'] as const
}

export function usePutTasksTaskIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdDatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['dates']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).dates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdFilesKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/files', params] as const
}

export function useGetTasksTaskIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskIdFilesInputKey() {
  return ['tasks', '/tasks/{taskId}/files/input', 'POST'] as const
}

export function usePostTasksTaskIdFilesInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIdFilesInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['files']['input']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['files']['input']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).files.input.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdInstructionsKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/instructions', params] as const
}

export function useGetTasksTaskIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['instructions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdInstructionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).instructions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['instructions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdInstructionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).instructions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksTaskIdInstructionsKey() {
  return ['tasks', '/tasks/{taskId}/instructions', 'PUT'] as const
}

export function usePutTasksTaskIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['instructions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).instructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTasksTaskIdNameKey() {
  return ['tasks', '/tasks/{taskId}/name', 'PUT'] as const
}

export function usePutTasksTaskIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['name']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['name']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['name']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['name']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['name']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['name']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['name']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).name.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIdProgressKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}/progress', params] as const
}

export function useGetTasksTaskIdProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['progress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdProgressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIdProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['progress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIdProgressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskIdStartKey() {
  return ['tasks', '/tasks/{taskId}/start', 'POST'] as const
}

export function usePostTasksTaskIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey() {
  return ['users', '/users'] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeKey() {
  return ['users', '/users/me'] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeTimeZoneKey() {
  return ['users', '/users/me/timeZone'] as const
}

export function useGetUsersMeTimeZone<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.timeZone.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.timeZone.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeTimeZoneKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.timeZone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeTimeZone<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.timeZone.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.timeZone.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeTimeZoneKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.timeZone.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.timeZone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserIdKey() {
  return ['users', '/users/{userId}', 'PUT'] as const
}

export function usePutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdCustomFieldsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/customFields', params] as const
}

export function useGetUsersUserIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserIdCustomFieldsKey() {
  return ['users', '/users/{userId}/customFields', 'PUT'] as const
}

export function usePutUsersUserIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['customFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['customFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdCustomFieldsCustomFieldKeyKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
) {
  return ['users', '/users/{userId}/customFields/{customFieldKey}', params, params2] as const
}

export function useGetUsersUserIdCustomFieldsCustomFieldKey<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdCustomFieldsCustomFieldKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).customFields(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdCustomFieldsCustomFieldKey<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdCustomFieldsCustomFieldKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).customFields(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserIdCustomFieldsCustomFieldKeyKey() {
  return ['users', '/users/{userId}/customFields/{customFieldKey}', 'PUT'] as const
}

export function usePutUsersUserIdCustomFieldsCustomFieldKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdCustomFieldsCustomFieldKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['customFields']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['customFields']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .customFields(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdPasswordKey() {
  return ['users', '/users/{userId}/password', 'PUT'] as const
}

export function usePutUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2JobsForExternalIdKey(
  options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/jobs/for-external-id', keyArgs] as const
}

export function useGetV2JobsForExternalId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsForExternalIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.jobs['for-external-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2JobsForExternalId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.jobs)['for-external-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsForExternalIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.jobs)['for-external-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.jobs['for-external-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2JobsJobIdKey(params: Parameters<typeof client.v2.jobs>[0]) {
  return ['v2', '/v2/jobs/{jobId}', params] as const
}

export function useGetV2JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2JobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2JobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2JobsJobIdDatesKey() {
  return ['v2', '/v2/jobs/{jobId}/dates', 'PUT'] as const
}

export function usePutV2JobsJobIdDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdDatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['dates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.jobs>['dates']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.jobs(params).dates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2JobsJobIdFilesAddExternalLinkKey() {
  return ['v2', '/v2/jobs/{jobId}/files/addExternalLink', 'POST'] as const
}

export function usePostV2JobsJobIdFilesAddExternalLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2JobsJobIdFilesAddExternalLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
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
              ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['addExternalLink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.addExternalLink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2JobsJobIdFilesDeliveredKey(params: Parameters<typeof client.v2.jobs>[0]) {
  return ['v2', '/v2/jobs/{jobId}/files/delivered', params] as const
}

export function useGetV2JobsJobIdFilesDelivered<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsJobIdFilesDeliveredKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.jobs(params).files.delivered.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2JobsJobIdFilesDelivered<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsJobIdFilesDeliveredKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.jobs(params).files.delivered.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2JobsJobIdFilesDeliveredAddKey() {
  return ['v2', '/v2/jobs/{jobId}/files/delivered/add', 'PUT'] as const
}

export function usePutV2JobsJobIdFilesDeliveredAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdFilesDeliveredAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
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
              ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['delivered']['add']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.delivered.add.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2JobsJobIdFilesDeliveredAddLinkKey() {
  return ['v2', '/v2/jobs/{jobId}/files/delivered/addLink', 'POST'] as const
}

export function usePostV2JobsJobIdFilesDeliveredAddLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2JobsJobIdFilesDeliveredAddLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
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
              ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['delivered']['addLink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.delivered.addLink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2JobsJobIdFilesDeliveredUploadKey() {
  return ['v2', '/v2/jobs/{jobId}/files/delivered/upload', 'POST'] as const
}

export function usePostV2JobsJobIdFilesDeliveredUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2JobsJobIdFilesDeliveredUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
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
              ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['delivered']['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.delivered.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2JobsJobIdFilesSharedReferenceFilesKey(
  params: Parameters<typeof client.v2.jobs>[0],
) {
  return ['v2', '/v2/jobs/{jobId}/files/sharedReferenceFiles', params] as const
}

export function useGetV2JobsJobIdFilesSharedReferenceFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsJobIdFilesSharedReferenceFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.sharedReferenceFiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2JobsJobIdFilesSharedReferenceFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsJobIdFilesSharedReferenceFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.sharedReferenceFiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2JobsJobIdFilesSharedReferenceFilesShareKey() {
  return ['v2', '/v2/jobs/{jobId}/files/sharedReferenceFiles/share', 'PUT'] as const
}

export function usePutV2JobsJobIdFilesSharedReferenceFilesShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdFilesSharedReferenceFilesShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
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
              ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['sharedReferenceFiles']['share']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.sharedReferenceFiles.share.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2JobsJobIdFilesSharedWorkFilesKey(
  params: Parameters<typeof client.v2.jobs>[0],
) {
  return ['v2', '/v2/jobs/{jobId}/files/sharedWorkFiles', params] as const
}

export function useGetV2JobsJobIdFilesSharedWorkFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsJobIdFilesSharedWorkFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.sharedWorkFiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2JobsJobIdFilesSharedWorkFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2JobsJobIdFilesSharedWorkFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.sharedWorkFiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2JobsJobIdFilesSharedWorkFilesShareKey() {
  return ['v2', '/v2/jobs/{jobId}/files/sharedWorkFiles/share', 'PUT'] as const
}

export function usePutV2JobsJobIdFilesSharedWorkFilesShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdFilesSharedWorkFilesShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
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
              ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['sharedWorkFiles']['share']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.sharedWorkFiles.share.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2JobsJobIdFilesStopSharingKey() {
  return ['v2', '/v2/jobs/{jobId}/files/stopSharing', 'PUT'] as const
}

export function usePutV2JobsJobIdFilesStopSharing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdFilesStopSharingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.jobs>['files']['stopSharing']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .jobs(params)
          .files.stopSharing.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2JobsJobIdInstructionsKey() {
  return ['v2', '/v2/jobs/{jobId}/instructions', 'PUT'] as const
}

export function usePutV2JobsJobIdInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['instructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.jobs>['instructions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.jobs(params).instructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2JobsJobIdStatusKey() {
  return ['v2', '/v2/jobs/{jobId}/status', 'PUT'] as const
}

export function usePutV2JobsJobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.jobs>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.jobs(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2JobsJobIdVendorKey() {
  return ['v2', '/v2/jobs/{jobId}/vendor', 'PUT'] as const
}

export function usePutV2JobsJobIdVendor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2JobsJobIdVendorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.jobs>['vendor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.jobs>['vendor']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.jobs(params).vendor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ProjectsKey() {
  return ['v2', '/v2/projects', 'POST'] as const
}

export function usePostV2Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.projects.post>[0]
      options?: Parameters<typeof client.v2.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.projects.post>[0]
        options?: Parameters<typeof client.v2.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.projects.post>[0]
            options?: Parameters<typeof client.v2.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ProjectsFilesArchiveKey() {
  return ['v2', '/v2/projects/files/archive', 'POST'] as const
}

export function usePostV2ProjectsFilesArchive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.projects.files.archive.post>[0]
      options?: Parameters<typeof client.v2.projects.files.archive.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsFilesArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.projects.files.archive.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.projects.files.archive.post>[0]
        options?: Parameters<typeof client.v2.projects.files.archive.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.projects.files.archive.post>[0]
            options?: Parameters<typeof client.v2.projects.files.archive.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.projects.files.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsFilesFileIdKey(
  params: Parameters<typeof client.v2.projects.files>[0],
) {
  return ['v2', '/v2/projects/files/{fileId}', params] as const
}

export function useGetV2ProjectsFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsFilesFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsFilesFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ProjectsFilesFileIdDownloadFileNameKey(
  params: Parameters<typeof client.v2.projects.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects.files>['download']>[0],
) {
  return ['v2', '/v2/projects/files/{fileId}/download/{fileName}', params, params2] as const
}

export function useGetV2ProjectsFilesFileIdDownloadFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsFilesFileIdDownloadFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects
          .files(params)
          .download(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsFilesFileIdDownloadFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsFilesFileIdDownloadFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.projects.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects
          .files(params)
          .download(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ProjectsForExternalIdExternalProjectIdKey(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
) {
  return ['v2', '/v2/projects/for-external-id/{externalProjectId}', params] as const
}

export function useGetV2ProjectsForExternalIdExternalProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsForExternalIdExternalProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.projects['for-external-id'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsForExternalIdExternalProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.projects)['for-external-id']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsForExternalIdExternalProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.projects)['for-external-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.projects['for-external-id'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdKey(params: Parameters<typeof client.v2.projects>[0]) {
  return ['v2', '/v2/projects/{projectId}', params] as const
}

export function useGetV2ProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ProjectsProjectIdAddJobKey() {
  return ['v2', '/v2/projects/{projectId}/addJob', 'POST'] as const
}

export function usePostV2ProjectsProjectIdAddJob<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsProjectIdAddJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['addJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['addJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.projects(params).addJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdCatToolProjectKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/catToolProject', params] as const
}

export function useGetV2ProjectsProjectIdCatToolProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['catToolProject']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdCatToolProjectKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).catToolProject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdCatToolProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['catToolProject']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdCatToolProjectKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['catToolProject']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).catToolProject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdClientContactsKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/clientContacts', params] as const
}

export function useGetV2ProjectsProjectIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdClientContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).clientContacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdClientContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).clientContacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdClientContactsKey() {
  return ['v2', '/v2/projects/{projectId}/clientContacts', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdClientContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientContacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['clientContacts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .clientContacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdClientDeadlineKey() {
  return ['v2', '/v2/projects/{projectId}/clientDeadline', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdClientDeadline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdClientDeadlineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['clientDeadline']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .clientDeadline.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdClientNotesKey() {
  return ['v2', '/v2/projects/{projectId}/clientNotes', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdClientNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdClientNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['clientNotes']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .clientNotes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdClientReferenceNumberKey() {
  return ['v2', '/v2/projects/{projectId}/clientReferenceNumber', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdClientReferenceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdClientReferenceNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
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
              ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['clientReferenceNumber']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .clientReferenceNumber.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdCustomFieldsKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/customFields', params] as const
}

export function useGetV2ProjectsProjectIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdCustomFieldsKeyKey() {
  return ['v2', '/v2/projects/{projectId}/customFields/{key}', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdCustomFieldsKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['customFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdCustomFieldsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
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
              ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.projects>['customFields']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .customFields(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdFilesKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/files', params] as const
}

export function useGetV2ProjectsProjectIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdFilesAddKey() {
  return ['v2', '/v2/projects/{projectId}/files/add', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdFilesAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdFilesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['add']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['files']['add']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .files.add.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ProjectsProjectIdFilesAddExternalLinkKey() {
  return ['v2', '/v2/projects/{projectId}/files/addExternalLink', 'POST'] as const
}

export function usePostV2ProjectsProjectIdFilesAddExternalLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsProjectIdFilesAddExternalLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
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
              ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['files']['addExternalLink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .files.addExternalLink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ProjectsProjectIdFilesAddLinkKey() {
  return ['v2', '/v2/projects/{projectId}/files/addLink', 'POST'] as const
}

export function usePostV2ProjectsProjectIdFilesAddLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsProjectIdFilesAddLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['files']['addLink']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['files']['addLink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .files.addLink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdFilesDeliverableKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/files/deliverable', params] as const
}

export function useGetV2ProjectsProjectIdFilesDeliverable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdFilesDeliverableKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .projects(params)
          .files.deliverable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdFilesDeliverable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdFilesDeliverableKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['deliverable']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .projects(params)
          .files.deliverable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ProjectsProjectIdFilesUploadKey() {
  return ['v2', '/v2/projects/{projectId}/files/upload', 'POST'] as const
}

export function usePostV2ProjectsProjectIdFilesUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsProjectIdFilesUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['files']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['files']['upload']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['files']['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .files.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdFinanceKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/finance', params] as const
}

export function useGetV2ProjectsProjectIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ProjectsProjectIdFinancePayablesKey() {
  return ['v2', '/v2/projects/{projectId}/finance/payables', 'POST'] as const
}

export function usePostV2ProjectsProjectIdFinancePayables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['finance']['payables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsProjectIdFinancePayablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['finance']['payables']['post']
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
              ReturnType<typeof client.v2.projects>['finance']['payables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['finance']['payables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .finance.payables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdFinancePayablesPayableIdKey() {
  return ['v2', '/v2/projects/{projectId}/finance/payables/{payableId}', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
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
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .finance.payables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ProjectsProjectIdFinancePayablesPayableIdKey() {
  return ['v2', '/v2/projects/{projectId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function useDeleteV2ProjectsProjectIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ProjectsProjectIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['payables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .finance.payables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ProjectsProjectIdFinanceReceivablesKey() {
  return ['v2', '/v2/projects/{projectId}/finance/receivables', 'POST'] as const
}

export function usePostV2ProjectsProjectIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProjectsProjectIdFinanceReceivablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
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
              ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['finance']['receivables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .finance.receivables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdFinanceReceivablesReceivableIdKey() {
  return ['v2', '/v2/projects/{projectId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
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
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .finance.receivables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ProjectsProjectIdFinanceReceivablesReceivableIdKey() {
  return ['v2', '/v2/projects/{projectId}/finance/receivables/{receivableId}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.v2.projects>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ProjectsProjectIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.projects>['finance']['receivables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .finance.receivables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdInternalNotesKey() {
  return ['v2', '/v2/projects/{projectId}/internalNotes', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdInternalNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdInternalNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['internalNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['internalNotes']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .internalNotes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdJobsKey(params: Parameters<typeof client.v2.projects>[0]) {
  return ['v2', '/v2/projects/{projectId}/jobs', params] as const
}

export function useGetV2ProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdOrderDateKey() {
  return ['v2', '/v2/projects/{projectId}/orderDate', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdOrderDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdOrderDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['orderDate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['orderDate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .orderDate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ProjectsProjectIdProcessKey(
  params: Parameters<typeof client.v2.projects>[0],
) {
  return ['v2', '/v2/projects/{projectId}/process', params] as const
}

export function useGetV2ProjectsProjectIdProcess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['process']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdProcessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).process.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ProjectsProjectIdProcess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.projects>['process']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ProjectsProjectIdProcessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['process']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.projects(params).process.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdSourceLanguageKey() {
  return ['v2', '/v2/projects/{projectId}/sourceLanguage', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdSourceLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdSourceLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['sourceLanguage']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .sourceLanguage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdSpecializationKey() {
  return ['v2', '/v2/projects/{projectId}/specialization', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdSpecialization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdSpecializationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['specialization']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['specialization']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .specialization.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdStatusKey() {
  return ['v2', '/v2/projects/{projectId}/status', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.projects(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdTargetLanguagesKey() {
  return ['v2', '/v2/projects/{projectId}/targetLanguages', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdTargetLanguages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdTargetLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['targetLanguages']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .targetLanguages.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdVendorInstructionsKey() {
  return ['v2', '/v2/projects/{projectId}/vendorInstructions', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdVendorInstructions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdVendorInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['vendorInstructions']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.projects>['vendorInstructions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .projects(params)
          .vendorInstructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ProjectsProjectIdVolumeKey() {
  return ['v2', '/v2/projects/{projectId}/volume', 'PUT'] as const
}

export function usePutV2ProjectsProjectIdVolume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ProjectsProjectIdVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.projects>['volume']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.projects>['volume']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.projects(params).volume.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2QuotesKey() {
  return ['v2', '/v2/quotes', 'POST'] as const
}

export function usePostV2Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.quotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.quotes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.quotes.post>[0]
      options?: Parameters<typeof client.v2.quotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2QuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.quotes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.quotes.post>[0]
        options?: Parameters<typeof client.v2.quotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.quotes.post>[0]
            options?: Parameters<typeof client.v2.quotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.quotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2QuotesFilesArchiveKey() {
  return ['v2', '/v2/quotes/files/archive', 'POST'] as const
}

export function usePostV2QuotesFilesArchive<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.quotes.files.archive.post>[0]
      options?: Parameters<typeof client.v2.quotes.files.archive.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2QuotesFilesArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.quotes.files.archive.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.quotes.files.archive.post>[0]
        options?: Parameters<typeof client.v2.quotes.files.archive.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.quotes.files.archive.post>[0]
            options?: Parameters<typeof client.v2.quotes.files.archive.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.quotes.files.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2QuotesFilesFileIdKey(params: Parameters<typeof client.v2.quotes.files>[0]) {
  return ['v2', '/v2/quotes/files/{fileId}', params] as const
}

export function useGetV2QuotesFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesFilesFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesFilesFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2QuotesFilesFileIdDownloadFileNameKey(
  params: Parameters<typeof client.v2.quotes.files>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes.files>['download']>[0],
) {
  return ['v2', '/v2/quotes/files/{fileId}/download/{fileName}', params, params2] as const
}

export function useGetV2QuotesFilesFileIdDownloadFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesFilesFileIdDownloadFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes
          .files(params)
          .download(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesFilesFileIdDownloadFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesFilesFileIdDownloadFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.quotes.files>['download']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes
          .files(params)
          .download(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2QuotesQuoteIdKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}', params] as const
}

export function useGetV2QuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesQuoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdBusinessDaysKey() {
  return ['v2', '/v2/quotes/{quoteId}/businessDays', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdBusinessDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdBusinessDaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['businessDays']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['businessDays']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .businessDays.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2QuotesQuoteIdClientContactsKey(
  params: Parameters<typeof client.v2.quotes>[0],
) {
  return ['v2', '/v2/quotes/{quoteId}/clientContacts', params] as const
}

export function useGetV2QuotesQuoteIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdClientContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).clientContacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesQuoteIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdClientContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).clientContacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdClientContactsKey() {
  return ['v2', '/v2/quotes/{quoteId}/clientContacts', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdClientContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdClientContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['clientContacts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .clientContacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdClientNotesKey() {
  return ['v2', '/v2/quotes/{quoteId}/clientNotes', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdClientNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdClientNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['clientNotes']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .clientNotes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdClientReferenceNumberKey() {
  return ['v2', '/v2/quotes/{quoteId}/clientReferenceNumber', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdClientReferenceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdClientReferenceNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['clientReferenceNumber']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .clientReferenceNumber.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2QuotesQuoteIdCustomFieldsKey(
  params: Parameters<typeof client.v2.quotes>[0],
) {
  return ['v2', '/v2/quotes/{quoteId}/customFields', params] as const
}

export function useGetV2QuotesQuoteIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesQuoteIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdCustomFieldsKeyKey() {
  return ['v2', '/v2/quotes/{quoteId}/customFields/{key}', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdCustomFieldsKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['customFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdCustomFieldsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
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
              ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.quotes>['customFields']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .customFields(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdExpectedDeliveryDateKey() {
  return ['v2', '/v2/quotes/{quoteId}/expectedDeliveryDate', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdExpectedDeliveryDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdExpectedDeliveryDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['expectedDeliveryDate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .expectedDeliveryDate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2QuotesQuoteIdFilesKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}/files', params] as const
}

export function useGetV2QuotesQuoteIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesQuoteIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdFilesAddKey() {
  return ['v2', '/v2/quotes/{quoteId}/files/add', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdFilesAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdFilesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['add']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['add']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.quotes(params).files.add.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2QuotesQuoteIdFilesUploadKey() {
  return ['v2', '/v2/quotes/{quoteId}/files/upload', 'POST'] as const
}

export function usePostV2QuotesQuoteIdFilesUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2QuotesQuoteIdFilesUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['files']['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .files.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2QuotesQuoteIdFinanceKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}/finance', params] as const
}

export function useGetV2QuotesQuoteIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesQuoteIdFinance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdFinanceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).finance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2QuotesQuoteIdFinancePayablesKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/payables', 'POST'] as const
}

export function usePostV2QuotesQuoteIdFinancePayables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2QuotesQuoteIdFinancePayablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['finance']['payables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .finance.payables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdFinancePayablesPayableIdKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/payables/{payableId}', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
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
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .finance.payables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2QuotesQuoteIdFinancePayablesPayableIdKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/payables/{payableId}', 'DELETE'] as const
}

export function useDeleteV2QuotesQuoteIdFinancePayablesPayableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['payables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2QuotesQuoteIdFinancePayablesPayableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['payables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .finance.payables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2QuotesQuoteIdFinanceReceivablesKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/receivables', 'POST'] as const
}

export function usePostV2QuotesQuoteIdFinanceReceivables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2QuotesQuoteIdFinanceReceivablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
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
              ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['finance']['receivables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .finance.receivables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdFinanceReceivablesReceivableIdKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/receivables/{receivableId}', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdFinanceReceivablesReceivableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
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
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .finance.receivables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2QuotesQuoteIdFinanceReceivablesReceivableIdKey() {
  return ['v2', '/v2/quotes/{quoteId}/finance/receivables/{receivableId}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.quotes>[0],
  params2: Parameters<ReturnType<typeof client.v2.quotes>['finance']['receivables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2QuotesQuoteIdFinanceReceivablesReceivableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.quotes>['finance']['receivables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .finance.receivables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdInternalNotesKey() {
  return ['v2', '/v2/quotes/{quoteId}/internalNotes', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdInternalNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdInternalNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['internalNotes']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .internalNotes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2QuotesQuoteIdJobsKey(params: Parameters<typeof client.v2.quotes>[0]) {
  return ['v2', '/v2/quotes/{quoteId}/jobs', params] as const
}

export function useGetV2QuotesQuoteIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2QuotesQuoteIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.quotes>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2QuotesQuoteIdJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.quotes(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdQuoteExpiryKey() {
  return ['v2', '/v2/quotes/{quoteId}/quoteExpiry', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdQuoteExpiry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdQuoteExpiryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['quoteExpiry']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .quoteExpiry.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdSourceLanguageKey() {
  return ['v2', '/v2/quotes/{quoteId}/sourceLanguage', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdSourceLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdSourceLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['sourceLanguage']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .sourceLanguage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdSpecializationKey() {
  return ['v2', '/v2/quotes/{quoteId}/specialization', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdSpecialization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdSpecializationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['specialization']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['specialization']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .specialization.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdStatusKey() {
  return ['v2', '/v2/quotes/{quoteId}/status', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.quotes(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdTargetLanguagesKey() {
  return ['v2', '/v2/quotes/{quoteId}/targetLanguages', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdTargetLanguages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdTargetLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['targetLanguages']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .targetLanguages.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdVendorInstructionsKey() {
  return ['v2', '/v2/quotes/{quoteId}/vendorInstructions', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdVendorInstructions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdVendorInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.quotes>['vendorInstructions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .quotes(params)
          .vendorInstructions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2QuotesQuoteIdVolumeKey() {
  return ['v2', '/v2/quotes/{quoteId}/volume', 'PUT'] as const
}

export function usePutV2QuotesQuoteIdVolume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2QuotesQuoteIdVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.quotes>['volume']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.quotes>['volume']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.quotes(params).volume.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
