import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAccountsKey(options?: Parameters<typeof client.Accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Accounts', '/Accounts', keyArgs] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsKey() {
  return ['Accounts', '/Accounts', 'PUT'] as const
}

export function usePutAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Accounts.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Accounts.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Accounts.put>[0]
      options?: Parameters<typeof client.Accounts.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Accounts.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Accounts.put>[0]
        options?: Parameters<typeof client.Accounts.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Accounts.put>[0]
            options?: Parameters<typeof client.Accounts.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Accounts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIDKey(params: Parameters<typeof client.Accounts>[0]) {
  return ['Accounts', '/Accounts/{AccountID}', params] as const
}

export function useGetAccountsAccountID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIDKey() {
  return ['Accounts', '/Accounts/{AccountID}', 'POST'] as const
}

export function usePostAccountsAccountID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Accounts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Accounts>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Accounts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Accounts>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Accounts>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Accounts>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Accounts(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIDKey() {
  return ['Accounts', '/Accounts/{AccountID}', 'DELETE'] as const
}

export function useDeleteAccountsAccountID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Accounts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIDAttachmentsKey(
  params: Parameters<typeof client.Accounts>[0],
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments', params] as const
}

export function useGetAccountsAccountIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Accounts>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Accounts(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Accounts>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Accounts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Accounts(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIDAttachmentsAttachmentIDKey(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{AttachmentID}', params, params2] as const
}

export function useGetAccountsAccountIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Accounts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Accounts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIDAttachmentsFileNameKey(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
) {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{FileName}', params, params2] as const
}

export function useGetAccountsAccountIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Accounts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Accounts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIDAttachmentsFileNameKey() {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutAccountsAccountIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Accounts(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIDAttachmentsFileNameKey() {
  return ['Accounts', '/Accounts/{AccountID}/Attachments/{FileName}', 'POST'] as const
}

export function usePostAccountsAccountIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Accounts>[0],
  params2: Parameters<ReturnType<typeof client.Accounts>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Accounts>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Accounts(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBatchPaymentsKey(options?: Parameters<typeof client.BatchPayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BatchPayments', '/BatchPayments', keyArgs] as const
}

export function useGetBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BatchPayments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BatchPayments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BatchPayments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.BatchPayments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BatchPayments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBatchPaymentsKey() {
  return ['BatchPayments', '/BatchPayments', 'PUT'] as const
}

export function usePutBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchPayments.put>[0]
      options?: Parameters<typeof client.BatchPayments.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBatchPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BatchPayments.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchPayments.put>[0]
        options?: Parameters<typeof client.BatchPayments.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchPayments.put>[0]
            options?: Parameters<typeof client.BatchPayments.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchPayments.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBatchPaymentsKey() {
  return ['BatchPayments', '/BatchPayments', 'POST'] as const
}

export function usePostBatchPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchPayments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchPayments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchPayments.post>[0]
      options?: Parameters<typeof client.BatchPayments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BatchPayments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchPayments.post>[0]
        options?: Parameters<typeof client.BatchPayments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchPayments.post>[0]
            options?: Parameters<typeof client.BatchPayments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchPayments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBatchPaymentsBatchPaymentIDKey(
  params: Parameters<typeof client.BatchPayments>[0],
) {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}', params] as const
}

export function useGetBatchPaymentsBatchPaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BatchPayments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchPaymentsBatchPaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BatchPayments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchPaymentsBatchPaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BatchPayments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchPaymentsBatchPaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BatchPayments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBatchPaymentsBatchPaymentIDKey() {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}', 'POST'] as const
}

export function usePostBatchPaymentsBatchPaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BatchPayments>['post']>[0]
        options?: Parameters<ReturnType<typeof client.BatchPayments>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchPaymentsBatchPaymentIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BatchPayments>['post']>[0]
        options?: Parameters<ReturnType<typeof client.BatchPayments>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BatchPayments>['post']>[0]
            options?: Parameters<ReturnType<typeof client.BatchPayments>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchPayments(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBatchPaymentsBatchPaymentIDHistoryKey(
  params: Parameters<typeof client.BatchPayments>[0],
) {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}/History', params] as const
}

export function useGetBatchPaymentsBatchPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchPaymentsBatchPaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BatchPayments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchPaymentsBatchPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchPaymentsBatchPaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BatchPayments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBatchPaymentsBatchPaymentIDHistoryKey() {
  return ['BatchPayments', '/BatchPayments/{BatchPaymentID}/History', 'PUT'] as const
}

export function usePutBatchPaymentsBatchPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BatchPayments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBatchPaymentsBatchPaymentIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BatchPayments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.BatchPayments>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BatchPayments(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransactionsKey(
  options?: Parameters<typeof client.BankTransactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankTransactions', '/BankTransactions', keyArgs] as const
}

export function useGetBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BankTransactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BankTransactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.BankTransactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBankTransactionsKey() {
  return ['BankTransactions', '/BankTransactions', 'PUT'] as const
}

export function usePutBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BankTransactions.put>[0]
      options?: Parameters<typeof client.BankTransactions.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBankTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BankTransactions.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BankTransactions.put>[0]
        options?: Parameters<typeof client.BankTransactions.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BankTransactions.put>[0]
            options?: Parameters<typeof client.BankTransactions.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.BankTransactions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransactionsKey() {
  return ['BankTransactions', '/BankTransactions', 'POST'] as const
}

export function usePostBankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BankTransactions.post>[0]
      options?: Parameters<typeof client.BankTransactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BankTransactions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BankTransactions.post>[0]
        options?: Parameters<typeof client.BankTransactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BankTransactions.post>[0]
            options?: Parameters<typeof client.BankTransactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BankTransactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransactionsBankTransactionIDKey(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}', params, keyArgs] as const
}

export function useGetBankTransactionsBankTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransactionsBankTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBankTransactionsBankTransactionIDKey() {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}', 'POST'] as const
}

export function usePostBankTransactionsBankTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransactions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransactions>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransactionsBankTransactionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransactions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransactions>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BankTransactions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.BankTransactions>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.BankTransactions(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransactionsBankTransactionIDAttachmentsKey(
  params: Parameters<typeof client.BankTransactions>[0],
) {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}/Attachments', params] as const
}

export function useGetBankTransactionsBankTransactionIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransactionsBankTransactionIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBankTransactionsBankTransactionIDAttachmentsAttachmentIDKey(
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

export function useGetBankTransactionsBankTransactionIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransactions(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransactionsBankTransactionIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransactions(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBankTransactionsBankTransactionIDAttachmentsFileNameKey(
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

export function useGetBankTransactionsBankTransactionIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransactions(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransactionsBankTransactionIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransactions(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBankTransactionsBankTransactionIDAttachmentsFileNameKey() {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function usePutBankTransactionsBankTransactionIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBankTransactionsBankTransactionIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BankTransactions(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransactionsBankTransactionIDAttachmentsFileNameKey() {
  return [
    'BankTransactions',
    '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function usePostBankTransactionsBankTransactionIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  params2: Parameters<ReturnType<typeof client.BankTransactions>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransactionsBankTransactionIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.BankTransactions>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BankTransactions(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransactionsBankTransactionIDHistoryKey(
  params: Parameters<typeof client.BankTransactions>[0],
) {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}/History', params] as const
}

export function useGetBankTransactionsBankTransactionIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransactionsBankTransactionIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransactionsBankTransactionIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransactions(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBankTransactionsBankTransactionIDHistoryKey() {
  return ['BankTransactions', '/BankTransactions/{BankTransactionID}/History', 'PUT'] as const
}

export function usePutBankTransactionsBankTransactionIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBankTransactionsBankTransactionIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransactions>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.BankTransactions>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BankTransactions(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransfersKey(options?: Parameters<typeof client.BankTransfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankTransfers', '/BankTransfers', keyArgs] as const
}

export function useGetBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BankTransfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BankTransfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.BankTransfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBankTransfersKey() {
  return ['BankTransfers', '/BankTransfers', 'PUT'] as const
}

export function usePutBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BankTransfers.put>[0]
      options?: Parameters<typeof client.BankTransfers.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBankTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BankTransfers.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BankTransfers.put>[0]
        options?: Parameters<typeof client.BankTransfers.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BankTransfers.put>[0]
            options?: Parameters<typeof client.BankTransfers.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.BankTransfers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransfersKey() {
  return ['BankTransfers', '/BankTransfers', 'POST'] as const
}

export function usePostBankTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.BankTransfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BankTransfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BankTransfers.post>[0]
      options?: Parameters<typeof client.BankTransfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BankTransfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BankTransfers.post>[0]
        options?: Parameters<typeof client.BankTransfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BankTransfers.post>[0]
            options?: Parameters<typeof client.BankTransfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BankTransfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransfersBankTransferIDKey(
  params: Parameters<typeof client.BankTransfers>[0],
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}', params] as const
}

export function useGetBankTransfersBankTransferID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransfersBankTransferID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBankTransfersBankTransferIDKey() {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}', 'POST'] as const
}

export function usePostBankTransfersBankTransferID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransfers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransfers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransfersBankTransferIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransfers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransfers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BankTransfers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.BankTransfers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.BankTransfers(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransfersBankTransferIDAttachmentsKey(
  params: Parameters<typeof client.BankTransfers>[0],
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/Attachments', params] as const
}

export function useGetBankTransfersBankTransferIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransfersBankTransferIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBankTransfersBankTransferIDAttachmentsAttachmentIDKey(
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

export function useGetBankTransfersBankTransferIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransfers(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransfersBankTransferIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransfers(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBankTransfersBankTransferIDAttachmentsFileNameKey(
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

export function useGetBankTransfersBankTransferIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransfers(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransfersBankTransferIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BankTransfers(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBankTransfersBankTransferIDAttachmentsFileNameKey() {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutBankTransfersBankTransferIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBankTransfersBankTransferIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BankTransfers(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBankTransfersBankTransferIDAttachmentsFileNameKey() {
  return [
    'BankTransfers',
    '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function usePostBankTransfersBankTransferIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  params2: Parameters<ReturnType<typeof client.BankTransfers>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBankTransfersBankTransferIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.BankTransfers>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BankTransfers(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBankTransfersBankTransferIDHistoryKey(
  params: Parameters<typeof client.BankTransfers>[0],
) {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/History', params] as const
}

export function useGetBankTransfersBankTransferIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBankTransfersBankTransferIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBankTransfersBankTransferIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BankTransfers(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBankTransfersBankTransferIDHistoryKey() {
  return ['BankTransfers', '/BankTransfers/{BankTransferID}/History', 'PUT'] as const
}

export function usePutBankTransfersBankTransferIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BankTransfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBankTransfersBankTransferIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BankTransfers>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.BankTransfers>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BankTransfers(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBrandingThemesKey() {
  return ['BrandingThemes', '/BrandingThemes'] as const
}

export function useGetBrandingThemes<
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BrandingThemes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBrandingThemesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BrandingThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrandingThemes<
  TError = Exclude<Awaited<ReturnType<typeof client.BrandingThemes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.BrandingThemes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBrandingThemesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.BrandingThemes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BrandingThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrandingThemesBrandingThemeIDKey(
  params: Parameters<typeof client.BrandingThemes>[0],
) {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}', params] as const
}

export function useGetBrandingThemesBrandingThemeID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BrandingThemes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrandingThemesBrandingThemeIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BrandingThemes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrandingThemesBrandingThemeID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BrandingThemes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrandingThemesBrandingThemeIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.BrandingThemes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrandingThemesBrandingThemeIDPaymentServicesKey(
  params: Parameters<typeof client.BrandingThemes>[0],
) {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}/PaymentServices', params] as const
}

export function useGetBrandingThemesBrandingThemeIDPaymentServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrandingThemesBrandingThemeIDPaymentServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BrandingThemes(params)
          .PaymentServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrandingThemesBrandingThemeIDPaymentServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrandingThemesBrandingThemeIDPaymentServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .BrandingThemes(params)
          .PaymentServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBrandingThemesBrandingThemeIDPaymentServicesKey() {
  return ['BrandingThemes', '/BrandingThemes/{BrandingThemeID}/PaymentServices', 'POST'] as const
}

export function usePostBrandingThemesBrandingThemeIDPaymentServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.BrandingThemes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBrandingThemesBrandingThemeIDPaymentServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.BrandingThemes>['PaymentServices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .BrandingThemes(params)
          .PaymentServices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBudgetsKey(options?: Parameters<typeof client.Budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Budgets', '/Budgets', keyArgs] as const
}

export function useGetBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Budgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Budgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.Budgets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Budgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Budgets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Budgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBudgetsBudgetIDKey(
  params: Parameters<typeof client.Budgets>[0],
  options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Budgets', '/Budgets/{BudgetID}', params, keyArgs] as const
}

export function useGetBudgetsBudgetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Budgets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsBudgetIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Budgets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBudgetsBudgetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Budgets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Budgets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsBudgetIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Budgets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsKey(options?: Parameters<typeof client.Contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Contacts', '/Contacts', keyArgs] as const
}

export function useGetContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsKey() {
  return ['Contacts', '/Contacts', 'PUT'] as const
}

export function usePutContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Contacts.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Contacts.put>[0]
      options?: Parameters<typeof client.Contacts.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Contacts.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Contacts.put>[0]
        options?: Parameters<typeof client.Contacts.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Contacts.put>[0]
            options?: Parameters<typeof client.Contacts.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Contacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactsKey() {
  return ['Contacts', '/Contacts', 'POST'] as const
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.Contacts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Contacts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Contacts.post>[0]
      options?: Parameters<typeof client.Contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Contacts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Contacts.post>[0]
        options?: Parameters<typeof client.Contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Contacts.post>[0]
            options?: Parameters<typeof client.Contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsContactNumberKey(params: Parameters<typeof client.Contacts>[0]) {
  return ['Contacts', '/Contacts/{ContactNumber}', params] as const
}

export function useGetContactsContactNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsContactIDKey(params: Parameters<typeof client.Contacts>[0]) {
  return ['Contacts', '/Contacts/{ContactID}', params] as const
}

export function useGetContactsContactID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsContactIDKey() {
  return ['Contacts', '/Contacts/{ContactID}', 'POST'] as const
}

export function usePostContactsContactID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Contacts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Contacts>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsContactIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Contacts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Contacts>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Contacts>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Contacts>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Contacts(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsContactIDAttachmentsKey(
  params: Parameters<typeof client.Contacts>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments', params] as const
}

export function useGetContactsContactIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsContactIDAttachmentsAttachmentIDKey(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{AttachmentID}', params, params2] as const
}

export function useGetContactsContactIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Contacts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Contacts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsContactIDAttachmentsFileNameKey(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{FileName}', params, params2] as const
}

export function useGetContactsContactIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Contacts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Contacts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsContactIDAttachmentsFileNameKey() {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutContactsContactIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsContactIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Contacts(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactsContactIDAttachmentsFileNameKey() {
  return ['Contacts', '/Contacts/{ContactID}/Attachments/{FileName}', 'POST'] as const
}

export function usePostContactsContactIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  params2: Parameters<ReturnType<typeof client.Contacts>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsContactIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Contacts>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Contacts(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsContactIDCISSettingsKey(
  params: Parameters<typeof client.Contacts>[0],
) {
  return ['Contacts', '/Contacts/{ContactID}/CISSettings', params] as const
}

export function useGetContactsContactIDCISSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['CISSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDCISSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).CISSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactIDCISSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['CISSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDCISSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).CISSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsContactIDHistoryKey(params: Parameters<typeof client.Contacts>[0]) {
  return ['Contacts', '/Contacts/{ContactID}/History', params] as const
}

export function useGetContactsContactIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsContactIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Contacts>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsContactIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Contacts(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsContactIDHistoryKey() {
  return ['Contacts', '/Contacts/{ContactID}/History', 'PUT'] as const
}

export function usePutContactsContactIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Contacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsContactIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Contacts>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Contacts>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Contacts(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactGroupsKey(options?: Parameters<typeof client.ContactGroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ContactGroups', '/ContactGroups', keyArgs] as const
}

export function useGetContactGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ContactGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ContactGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ContactGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ContactGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ContactGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactGroupsKey() {
  return ['ContactGroups', '/ContactGroups', 'PUT'] as const
}

export function usePutContactGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.ContactGroups.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ContactGroups.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ContactGroups.put>[0]
      options?: Parameters<typeof client.ContactGroups.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ContactGroups.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ContactGroups.put>[0]
        options?: Parameters<typeof client.ContactGroups.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ContactGroups.put>[0]
            options?: Parameters<typeof client.ContactGroups.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.ContactGroups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactGroupsContactGroupIDKey(
  params: Parameters<typeof client.ContactGroups>[0],
) {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}', params] as const
}

export function useGetContactGroupsContactGroupID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ContactGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactGroupsContactGroupIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ContactGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactGroupsContactGroupID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ContactGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactGroupsContactGroupIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ContactGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactGroupsContactGroupIDKey() {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}', 'POST'] as const
}

export function usePostContactGroupsContactGroupID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ContactGroups>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ContactGroups>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactGroupsContactGroupIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ContactGroups>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ContactGroups>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ContactGroups>['post']>[0]
            options?: Parameters<ReturnType<typeof client.ContactGroups>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ContactGroups(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactGroupsContactGroupIDContactsKey() {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}/Contacts', 'PUT'] as const
}

export function usePutContactGroupsContactGroupIDContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactGroupsContactGroupIDContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ContactGroups(params)
          .Contacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactGroupsContactGroupIDContactsKey() {
  return ['ContactGroups', '/ContactGroups/{ContactGroupID}/Contacts', 'DELETE'] as const
}

export function useDeleteContactGroupsContactGroupIDContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactGroupsContactGroupIDContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ContactGroups(params)
          .Contacts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactGroupsContactGroupIDContactsContactIDKey() {
  return [
    'ContactGroups',
    '/ContactGroups/{ContactGroupID}/Contacts/{ContactID}',
    'DELETE',
  ] as const
}

export function useDeleteContactGroupsContactGroupIDContactsContactID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ContactGroups>[0],
  params2: Parameters<ReturnType<typeof client.ContactGroups>['Contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactGroupsContactGroupIDContactsContactIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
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
              ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ContactGroups>['Contacts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ContactGroups(params)
          .Contacts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesKey(options?: Parameters<typeof client.CreditNotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['CreditNotes', '/CreditNotes', keyArgs] as const
}

export function useGetCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.CreditNotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.CreditNotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.CreditNotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCreditNotesKey() {
  return ['CreditNotes', '/CreditNotes', 'PUT'] as const
}

export function usePutCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreditNotes.put>[0]
      options?: Parameters<typeof client.CreditNotes.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreditNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreditNotes.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreditNotes.put>[0]
        options?: Parameters<typeof client.CreditNotes.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreditNotes.put>[0]
            options?: Parameters<typeof client.CreditNotes.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreditNotes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditNotesKey() {
  return ['CreditNotes', '/CreditNotes', 'POST'] as const
}

export function usePostCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.CreditNotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreditNotes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreditNotes.post>[0]
      options?: Parameters<typeof client.CreditNotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreditNotes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreditNotes.post>[0]
        options?: Parameters<typeof client.CreditNotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreditNotes.post>[0]
            options?: Parameters<typeof client.CreditNotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreditNotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesCreditNoteIDKey(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}', params, keyArgs] as const
}

export function useGetCreditNotesCreditNoteID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesCreditNoteID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreditNotesCreditNoteIDKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}', 'POST'] as const
}

export function usePostCreditNotesCreditNoteID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.CreditNotes>['post']>[0]
        options?: Parameters<ReturnType<typeof client.CreditNotes>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesCreditNoteIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.CreditNotes>['post']>[0]
        options?: Parameters<ReturnType<typeof client.CreditNotes>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.CreditNotes>['post']>[0]
            options?: Parameters<ReturnType<typeof client.CreditNotes>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreditNotes(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesCreditNoteIDAttachmentsKey(
  params: Parameters<typeof client.CreditNotes>[0],
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments', params] as const
}

export function useGetCreditNotesCreditNoteIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesCreditNoteIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCreditNotesCreditNoteIDAttachmentsAttachmentIDKey(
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

export function useGetCreditNotesCreditNoteIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .CreditNotes(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesCreditNoteIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .CreditNotes(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCreditNotesCreditNoteIDAttachmentsFileNameKey(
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

export function useGetCreditNotesCreditNoteIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .CreditNotes(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesCreditNoteIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .CreditNotes(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCreditNotesCreditNoteIDAttachmentsFileNameKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutCreditNotesCreditNoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreditNotesCreditNoteIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .CreditNotes(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditNotesCreditNoteIDAttachmentsFileNameKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Attachments/{FileName}', 'POST'] as const
}

export function usePostCreditNotesCreditNoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesCreditNoteIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.CreditNotes>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .CreditNotes(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesCreditNoteIDPdfKey(
  params: Parameters<typeof client.CreditNotes>[0],
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/pdf', params] as const
}

export function useGetCreditNotesCreditNoteIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesCreditNoteIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCreditNotesCreditNoteIDAllocationsKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/Allocations', 'PUT'] as const
}

export function usePutCreditNotesCreditNoteIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreditNotesCreditNoteIDAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .CreditNotes(params)
          .Allocations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDKey() {
  return [
    'CreditNotes',
    '/CreditNotes/{CreditNoteID}/Allocations/{AllocationID}',
    'DELETE',
  ] as const
}

export function useDeleteCreditNotesCreditNoteIDAllocationsAllocationID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  params2: Parameters<ReturnType<typeof client.CreditNotes>['Allocations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCreditNotesCreditNoteIDAllocationsAllocationIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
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
              ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.CreditNotes>['Allocations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .CreditNotes(params)
          .Allocations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesCreditNoteIDHistoryKey(
  params: Parameters<typeof client.CreditNotes>[0],
) {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/History', params] as const
}

export function useGetCreditNotesCreditNoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesCreditNoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesCreditNoteIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.CreditNotes(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCreditNotesCreditNoteIDHistoryKey() {
  return ['CreditNotes', '/CreditNotes/{CreditNoteID}/History', 'PUT'] as const
}

export function usePutCreditNotesCreditNoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.CreditNotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreditNotesCreditNoteIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.CreditNotes>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.CreditNotes>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreditNotes(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCurrenciesKey(options?: Parameters<typeof client.Currencies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Currencies', '/Currencies', keyArgs] as const
}

export function useGetCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCurrenciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCurrenciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Currencies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCurrenciesKey() {
  return ['Currencies', '/Currencies', 'PUT'] as const
}

export function usePutCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.Currencies.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Currencies.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Currencies.put>[0]
      options?: Parameters<typeof client.Currencies.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCurrenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Currencies.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Currencies.put>[0]
        options?: Parameters<typeof client.Currencies.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Currencies.put>[0]
            options?: Parameters<typeof client.Currencies.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Currencies.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExpenseClaimsKey(options?: Parameters<typeof client.ExpenseClaims.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ExpenseClaims', '/ExpenseClaims', keyArgs] as const
}

export function useGetExpenseClaims<
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ExpenseClaims.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExpenseClaimsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ExpenseClaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExpenseClaims<
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ExpenseClaims.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExpenseClaimsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ExpenseClaims.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ExpenseClaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExpenseClaimsKey() {
  return ['ExpenseClaims', '/ExpenseClaims', 'PUT'] as const
}

export function usePutExpenseClaims<
  TError = Exclude<Awaited<ReturnType<typeof client.ExpenseClaims.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ExpenseClaims.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ExpenseClaims.put>[0]
      options?: Parameters<typeof client.ExpenseClaims.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExpenseClaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ExpenseClaims.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ExpenseClaims.put>[0]
        options?: Parameters<typeof client.ExpenseClaims.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ExpenseClaims.put>[0]
            options?: Parameters<typeof client.ExpenseClaims.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.ExpenseClaims.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExpenseClaimsExpenseClaimIDKey(
  params: Parameters<typeof client.ExpenseClaims>[0],
) {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}', params] as const
}

export function useGetExpenseClaimsExpenseClaimID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ExpenseClaims>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExpenseClaimsExpenseClaimIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ExpenseClaims(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExpenseClaimsExpenseClaimID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ExpenseClaims>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExpenseClaimsExpenseClaimIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ExpenseClaims(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExpenseClaimsExpenseClaimIDKey() {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}', 'POST'] as const
}

export function usePostExpenseClaimsExpenseClaimID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExpenseClaimsExpenseClaimIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[0]
            options?: Parameters<ReturnType<typeof client.ExpenseClaims>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ExpenseClaims(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExpenseClaimsExpenseClaimIDHistoryKey(
  params: Parameters<typeof client.ExpenseClaims>[0],
) {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}/History', params] as const
}

export function useGetExpenseClaimsExpenseClaimIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExpenseClaimsExpenseClaimIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ExpenseClaims(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExpenseClaimsExpenseClaimIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExpenseClaimsExpenseClaimIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ExpenseClaims(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExpenseClaimsExpenseClaimIDHistoryKey() {
  return ['ExpenseClaims', '/ExpenseClaims/{ExpenseClaimID}/History', 'PUT'] as const
}

export function usePutExpenseClaimsExpenseClaimIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ExpenseClaims>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExpenseClaimsExpenseClaimIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ExpenseClaims>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.ExpenseClaims>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ExpenseClaims(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesKey(options?: Parameters<typeof client.Invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Invoices', '/Invoices', keyArgs] as const
}

export function useGetInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInvoicesKey() {
  return ['Invoices', '/Invoices', 'PUT'] as const
}

export function usePutInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Invoices.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Invoices.put>[0]
      options?: Parameters<typeof client.Invoices.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Invoices.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Invoices.put>[0]
        options?: Parameters<typeof client.Invoices.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Invoices.put>[0]
            options?: Parameters<typeof client.Invoices.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Invoices.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesKey() {
  return ['Invoices', '/Invoices', 'POST'] as const
}

export function usePostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.Invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Invoices.post>[0]
      options?: Parameters<typeof client.Invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Invoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Invoices.post>[0]
        options?: Parameters<typeof client.Invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Invoices.post>[0]
            options?: Parameters<typeof client.Invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDKey(
  params: Parameters<typeof client.Invoices>[0],
  options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Invoices', '/Invoices/{InvoiceID}', params, keyArgs] as const
}

export function useGetInvoicesInvoiceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvoicesInvoiceIDKey() {
  return ['Invoices', '/Invoices/{InvoiceID}', 'POST'] as const
}

export function usePostInvoicesInvoiceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Invoices>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Invoices>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesInvoiceIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Invoices>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Invoices>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Invoices>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Invoices>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Invoices(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDPdfKey(params: Parameters<typeof client.Invoices>[0]) {
  return ['Invoices', '/Invoices/{InvoiceID}/pdf', params] as const
}

export function useGetInvoicesInvoiceIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDAttachmentsKey(
  params: Parameters<typeof client.Invoices>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments', params] as const
}

export function useGetInvoicesInvoiceIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDAttachmentsAttachmentIDKey(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{AttachmentID}', params, params2] as const
}

export function useGetInvoicesInvoiceIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Invoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Invoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDAttachmentsFileNameKey(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{FileName}', params, params2] as const
}

export function useGetInvoicesInvoiceIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Invoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Invoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInvoicesInvoiceIDAttachmentsFileNameKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutInvoicesInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvoicesInvoiceIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Invoices(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesInvoiceIDAttachmentsFileNameKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/Attachments/{FileName}', 'POST'] as const
}

export function usePostInvoicesInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  params2: Parameters<ReturnType<typeof client.Invoices>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesInvoiceIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Invoices>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Invoices(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDOnlineInvoiceKey(
  params: Parameters<typeof client.Invoices>[0],
) {
  return ['Invoices', '/Invoices/{InvoiceID}/OnlineInvoice', params] as const
}

export function useGetInvoicesInvoiceIDOnlineInvoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDOnlineInvoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).OnlineInvoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceIDOnlineInvoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDOnlineInvoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['OnlineInvoice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).OnlineInvoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvoicesInvoiceIDEmailKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/Email', 'POST'] as const
}

export function usePostInvoicesInvoiceIDEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesInvoiceIDEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['Email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Invoices>['Email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Invoices(params).Email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesInvoiceIDHistoryKey(params: Parameters<typeof client.Invoices>[0]) {
  return ['Invoices', '/Invoices/{InvoiceID}/History', params] as const
}

export function useGetInvoicesInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Invoices>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesInvoiceIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Invoices(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInvoicesInvoiceIDHistoryKey() {
  return ['Invoices', '/Invoices/{InvoiceID}/History', 'PUT'] as const
}

export function usePutInvoicesInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvoicesInvoiceIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Invoices>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Invoices>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Invoices(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoiceRemindersSettingsKey() {
  return ['InvoiceReminders', '/InvoiceReminders/Settings'] as const
}

export function useGetInvoiceRemindersSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.InvoiceReminders.Settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoiceRemindersSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.InvoiceReminders.Settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoiceRemindersSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.InvoiceReminders.Settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoiceRemindersSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.InvoiceReminders.Settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.InvoiceReminders.Settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsKey(options?: Parameters<typeof client.Items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items', keyArgs] as const
}

export function useGetItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetItemsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetItemsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutItemsKey() {
  return ['Items', '/Items', 'PUT'] as const
}

export function usePutItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.put>[0]
      options?: Parameters<typeof client.Items.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Items.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.put>[0]
        options?: Parameters<typeof client.Items.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.put>[0]
            options?: Parameters<typeof client.Items.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsKey() {
  return ['Items', '/Items', 'POST'] as const
}

export function usePostItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.post>[0]
      options?: Parameters<typeof client.Items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Items.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.post>[0]
        options?: Parameters<typeof client.Items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.post>[0]
            options?: Parameters<typeof client.Items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIDKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{ItemID}', params, keyArgs] as const
}

export function useGetItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIDKey() {
  return ['Items', '/Items/{ItemID}', 'POST'] as const
}

export function usePostItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Items>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteItemsItemIDKey() {
  return ['Items', '/Items/{ItemID}', 'DELETE'] as const
}

export function useDeleteItemsItemID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemsItemIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIDHistoryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{ItemID}/History', params] as const
}

export function useGetItemsItemIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutItemsItemIDHistoryKey() {
  return ['Items', '/Items/{ItemID}/History', 'PUT'] as const
}

export function usePutItemsItemIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutItemsItemIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Items>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJournalsKey(options?: Parameters<typeof client.Journals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Journals', '/Journals', keyArgs] as const
}

export function useGetJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Journals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Journals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.Journals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Journals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Journals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Journals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJournalsJournalIDKey(params: Parameters<typeof client.Journals>[0]) {
  return ['Journals', '/Journals/{JournalID}', params] as const
}

export function useGetJournalsJournalID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Journals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalsJournalIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Journals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJournalsJournalID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Journals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalsJournalIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Journals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJournalsJournalNumberKey(params: Parameters<typeof client.Journals>[0]) {
  return ['Journals', '/Journals/{JournalNumber}', params] as const
}

export function useGetJournalsJournalNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Journals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalsJournalNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Journals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJournalsJournalNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Journals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Journals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalsJournalNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Journals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Journals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLinkedTransactionsKey(
  options?: Parameters<typeof client.LinkedTransactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LinkedTransactions', '/LinkedTransactions', keyArgs] as const
}

export function useGetLinkedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LinkedTransactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinkedTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LinkedTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinkedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LinkedTransactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinkedTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LinkedTransactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LinkedTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLinkedTransactionsKey() {
  return ['LinkedTransactions', '/LinkedTransactions', 'PUT'] as const
}

export function usePutLinkedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.LinkedTransactions.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LinkedTransactions.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LinkedTransactions.put>[0]
      options?: Parameters<typeof client.LinkedTransactions.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinkedTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LinkedTransactions.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LinkedTransactions.put>[0]
        options?: Parameters<typeof client.LinkedTransactions.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LinkedTransactions.put>[0]
            options?: Parameters<typeof client.LinkedTransactions.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.LinkedTransactions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLinkedTransactionsLinkedTransactionIDKey(
  params: Parameters<typeof client.LinkedTransactions>[0],
) {
  return ['LinkedTransactions', '/LinkedTransactions/{LinkedTransactionID}', params] as const
}

export function useGetLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LinkedTransactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinkedTransactionsLinkedTransactionIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LinkedTransactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LinkedTransactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinkedTransactionsLinkedTransactionIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LinkedTransactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLinkedTransactionsLinkedTransactionIDKey() {
  return ['LinkedTransactions', '/LinkedTransactions/{LinkedTransactionID}', 'POST'] as const
}

export function usePostLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinkedTransactionsLinkedTransactionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.LinkedTransactions>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LinkedTransactions(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLinkedTransactionsLinkedTransactionIDKey() {
  return ['LinkedTransactions', '/LinkedTransactions/{LinkedTransactionID}', 'DELETE'] as const
}

export function useDeleteLinkedTransactionsLinkedTransactionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LinkedTransactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLinkedTransactionsLinkedTransactionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LinkedTransactions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LinkedTransactions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .LinkedTransactions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManualJournalsKey(options?: Parameters<typeof client.ManualJournals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ManualJournals', '/ManualJournals', keyArgs] as const
}

export function useGetManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ManualJournals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ManualJournals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ManualJournals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManualJournalsKey() {
  return ['ManualJournals', '/ManualJournals', 'PUT'] as const
}

export function usePutManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ManualJournals.put>[0]
      options?: Parameters<typeof client.ManualJournals.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutManualJournalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ManualJournals.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ManualJournals.put>[0]
        options?: Parameters<typeof client.ManualJournals.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ManualJournals.put>[0]
            options?: Parameters<typeof client.ManualJournals.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.ManualJournals.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostManualJournalsKey() {
  return ['ManualJournals', '/ManualJournals', 'POST'] as const
}

export function usePostManualJournals<
  TError = Exclude<Awaited<ReturnType<typeof client.ManualJournals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ManualJournals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ManualJournals.post>[0]
      options?: Parameters<typeof client.ManualJournals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManualJournalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ManualJournals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ManualJournals.post>[0]
        options?: Parameters<typeof client.ManualJournals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ManualJournals.post>[0]
            options?: Parameters<typeof client.ManualJournals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ManualJournals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManualJournalsManualJournalIDKey(
  params: Parameters<typeof client.ManualJournals>[0],
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}', params] as const
}

export function useGetManualJournalsManualJournalID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ManualJournals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManualJournalsManualJournalID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ManualJournals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManualJournalsManualJournalIDKey() {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}', 'POST'] as const
}

export function usePostManualJournalsManualJournalID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ManualJournals>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ManualJournals>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManualJournalsManualJournalIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ManualJournals>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ManualJournals>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ManualJournals>['post']>[0]
            options?: Parameters<ReturnType<typeof client.ManualJournals>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ManualJournals(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManualJournalsManualJournalIDAttachmentsKey(
  params: Parameters<typeof client.ManualJournals>[0],
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/Attachments', params] as const
}

export function useGetManualJournalsManualJournalIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManualJournalsManualJournalIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManualJournalsManualJournalIDAttachmentsAttachmentIDKey(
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

export function useGetManualJournalsManualJournalIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ManualJournals(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManualJournalsManualJournalIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ManualJournals(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManualJournalsManualJournalIDAttachmentsFileNameKey(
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

export function useGetManualJournalsManualJournalIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ManualJournals(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManualJournalsManualJournalIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ManualJournals(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManualJournalsManualJournalIDAttachmentsFileNameKey() {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function usePutManualJournalsManualJournalIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutManualJournalsManualJournalIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ManualJournals(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostManualJournalsManualJournalIDAttachmentsFileNameKey() {
  return [
    'ManualJournals',
    '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function usePostManualJournalsManualJournalIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  params2: Parameters<ReturnType<typeof client.ManualJournals>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManualJournalsManualJournalIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ManualJournals>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ManualJournals(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManualJournalsManualJournalIDHistoryKey(
  params: Parameters<typeof client.ManualJournals>[0],
) {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/History', params] as const
}

export function useGetManualJournalsManualJournalIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManualJournalsManualJournalIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManualJournalsManualJournalIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ManualJournals(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManualJournalsManualJournalIDHistoryKey() {
  return ['ManualJournals', '/ManualJournals/{ManualJournalID}/History', 'PUT'] as const
}

export function usePutManualJournalsManualJournalIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ManualJournals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutManualJournalsManualJournalIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ManualJournals>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.ManualJournals>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ManualJournals(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationKey() {
  return ['Organisation', '/Organisation'] as const
}

export function useGetOrganisation<
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Organisation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganisationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Organisation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisation<
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Organisation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganisationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Organisation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Organisation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationActionsKey() {
  return ['Organisation', '/Organisation/Actions'] as const
}

export function useGetOrganisationActions<
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.Actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Organisation.Actions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Organisation.Actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationActionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Organisation.Actions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Organisation.Actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationActions<
  TError = Exclude<Awaited<ReturnType<typeof client.Organisation.Actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Organisation.Actions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Organisation.Actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationActionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Organisation.Actions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Organisation.Actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationOrganisationIDCISSettingsKey(
  params: Parameters<typeof client.Organisation>[0],
) {
  return ['Organisation', '/Organisation/{OrganisationID}/CISSettings', params] as const
}

export function useGetOrganisationOrganisationIDCISSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Organisation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Organisation>['CISSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationOrganisationIDCISSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Organisation(params).CISSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationOrganisationIDCISSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Organisation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Organisation>['CISSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationOrganisationIDCISSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Organisation>['CISSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Organisation(params).CISSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOverpaymentsKey(options?: Parameters<typeof client.Overpayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Overpayments', '/Overpayments', keyArgs] as const
}

export function useGetOverpayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Overpayments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverpaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Overpayments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverpayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Overpayments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Overpayments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverpaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Overpayments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Overpayments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOverpaymentsOverpaymentIDKey(
  params: Parameters<typeof client.Overpayments>[0],
) {
  return ['Overpayments', '/Overpayments/{OverpaymentID}', params] as const
}

export function useGetOverpaymentsOverpaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Overpayments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverpaymentsOverpaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Overpayments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverpaymentsOverpaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Overpayments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverpaymentsOverpaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Overpayments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOverpaymentsOverpaymentIDAllocationsKey() {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/Allocations', 'PUT'] as const
}

export function usePutOverpaymentsOverpaymentIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOverpaymentsOverpaymentIDAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Overpayments>['Allocations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Overpayments(params)
          .Allocations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDKey() {
  return [
    'Overpayments',
    '/Overpayments/{OverpaymentID}/Allocations/{AllocationID}',
    'DELETE',
  ] as const
}

export function useDeleteOverpaymentsOverpaymentIDAllocationsAllocationID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  params2: Parameters<ReturnType<typeof client.Overpayments>['Allocations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOverpaymentsOverpaymentIDAllocationsAllocationIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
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
              ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Overpayments>['Allocations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Overpayments(params)
          .Allocations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOverpaymentsOverpaymentIDHistoryKey(
  params: Parameters<typeof client.Overpayments>[0],
) {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/History', params] as const
}

export function useGetOverpaymentsOverpaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Overpayments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverpaymentsOverpaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Overpayments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverpaymentsOverpaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Overpayments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverpaymentsOverpaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Overpayments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOverpaymentsOverpaymentIDHistoryKey() {
  return ['Overpayments', '/Overpayments/{OverpaymentID}/History', 'PUT'] as const
}

export function usePutOverpaymentsOverpaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Overpayments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOverpaymentsOverpaymentIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Overpayments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Overpayments>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Overpayments(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsKey(options?: Parameters<typeof client.Payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Payments', '/Payments', keyArgs] as const
}

export function useGetPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPaymentsKey() {
  return ['Payments', '/Payments', 'PUT'] as const
}

export function usePutPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Payments.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Payments.put>[0]
      options?: Parameters<typeof client.Payments.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Payments.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Payments.put>[0]
        options?: Parameters<typeof client.Payments.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Payments.put>[0]
            options?: Parameters<typeof client.Payments.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Payments.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsKey() {
  return ['Payments', '/Payments', 'POST'] as const
}

export function usePostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Payments.post>[0]
      options?: Parameters<typeof client.Payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Payments.post>[0]
        options?: Parameters<typeof client.Payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Payments.post>[0]
            options?: Parameters<typeof client.Payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsPaymentIDKey(params: Parameters<typeof client.Payments>[0]) {
  return ['Payments', '/Payments/{PaymentID}', params] as const
}

export function useGetPaymentsPaymentID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsPaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsPaymentID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsPaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentsPaymentIDKey() {
  return ['Payments', '/Payments/{PaymentID}', 'POST'] as const
}

export function usePostPaymentsPaymentID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Payments>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Payments>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsPaymentIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Payments>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Payments>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Payments>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Payments>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Payments(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsPaymentIDHistoryKey(params: Parameters<typeof client.Payments>[0]) {
  return ['Payments', '/Payments/{PaymentID}/History', params] as const
}

export function useGetPaymentsPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Payments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsPaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Payments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsPaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPaymentsPaymentIDHistoryKey() {
  return ['Payments', '/Payments/{PaymentID}/History', 'PUT'] as const
}

export function usePutPaymentsPaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Payments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Payments>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPaymentsPaymentIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Payments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Payments>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Payments>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Payments>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Payments(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentServicesKey() {
  return ['PaymentServices', '/PaymentServices'] as const
}

export function useGetPaymentServices<
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PaymentServices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPaymentServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PaymentServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentServices<
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PaymentServices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPaymentServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.PaymentServices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PaymentServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPaymentServicesKey() {
  return ['PaymentServices', '/PaymentServices', 'PUT'] as const
}

export function usePutPaymentServices<
  TError = Exclude<Awaited<ReturnType<typeof client.PaymentServices.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PaymentServices.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PaymentServices.put>[0]
      options?: Parameters<typeof client.PaymentServices.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPaymentServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PaymentServices.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PaymentServices.put>[0]
        options?: Parameters<typeof client.PaymentServices.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PaymentServices.put>[0]
            options?: Parameters<typeof client.PaymentServices.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.PaymentServices.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrepaymentsKey(options?: Parameters<typeof client.Prepayments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Prepayments', '/Prepayments', keyArgs] as const
}

export function useGetPrepayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Prepayments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrepaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Prepayments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrepayments<
  TError = Exclude<Awaited<ReturnType<typeof client.Prepayments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Prepayments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrepaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Prepayments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Prepayments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPrepaymentsPrepaymentIDKey(params: Parameters<typeof client.Prepayments>[0]) {
  return ['Prepayments', '/Prepayments/{PrepaymentID}', params] as const
}

export function useGetPrepaymentsPrepaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Prepayments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrepaymentsPrepaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Prepayments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrepaymentsPrepaymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Prepayments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrepaymentsPrepaymentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Prepayments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrepaymentsPrepaymentIDAllocationsKey() {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/Allocations', 'PUT'] as const
}

export function usePutPrepaymentsPrepaymentIDAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrepaymentsPrepaymentIDAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Prepayments>['Allocations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Prepayments(params)
          .Allocations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDKey() {
  return [
    'Prepayments',
    '/Prepayments/{PrepaymentID}/Allocations/{AllocationID}',
    'DELETE',
  ] as const
}

export function useDeletePrepaymentsPrepaymentIDAllocationsAllocationID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  params2: Parameters<ReturnType<typeof client.Prepayments>['Allocations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrepaymentsPrepaymentIDAllocationsAllocationIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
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
              ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Prepayments>['Allocations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Prepayments(params)
          .Allocations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrepaymentsPrepaymentIDHistoryKey(
  params: Parameters<typeof client.Prepayments>[0],
) {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/History', params] as const
}

export function useGetPrepaymentsPrepaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Prepayments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrepaymentsPrepaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Prepayments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrepaymentsPrepaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Prepayments>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrepaymentsPrepaymentIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Prepayments(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrepaymentsPrepaymentIDHistoryKey() {
  return ['Prepayments', '/Prepayments/{PrepaymentID}/History', 'PUT'] as const
}

export function usePutPrepaymentsPrepaymentIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Prepayments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrepaymentsPrepaymentIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Prepayments>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Prepayments>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Prepayments(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPurchaseOrdersKey(options?: Parameters<typeof client.PurchaseOrders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PurchaseOrders', '/PurchaseOrders', keyArgs] as const
}

export function useGetPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PurchaseOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PurchaseOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.PurchaseOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPurchaseOrdersKey() {
  return ['PurchaseOrders', '/PurchaseOrders', 'PUT'] as const
}

export function usePutPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PurchaseOrders.put>[0]
      options?: Parameters<typeof client.PurchaseOrders.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPurchaseOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PurchaseOrders.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PurchaseOrders.put>[0]
        options?: Parameters<typeof client.PurchaseOrders.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PurchaseOrders.put>[0]
            options?: Parameters<typeof client.PurchaseOrders.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.PurchaseOrders.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPurchaseOrdersKey() {
  return ['PurchaseOrders', '/PurchaseOrders', 'POST'] as const
}

export function usePostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.PurchaseOrders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PurchaseOrders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PurchaseOrders.post>[0]
      options?: Parameters<typeof client.PurchaseOrders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPurchaseOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PurchaseOrders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PurchaseOrders.post>[0]
        options?: Parameters<typeof client.PurchaseOrders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PurchaseOrders.post>[0]
            options?: Parameters<typeof client.PurchaseOrders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PurchaseOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderIDPdfKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/pdf', params] as const
}

export function useGetPurchaseOrdersPurchaseOrderIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderIDKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}', params] as const
}

export function useGetPurchaseOrdersPurchaseOrderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPurchaseOrdersPurchaseOrderIDKey() {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}', 'POST'] as const
}

export function usePostPurchaseOrdersPurchaseOrderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[0]
        options?: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPurchaseOrdersPurchaseOrderIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[0]
        options?: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[0]
            options?: Parameters<ReturnType<typeof client.PurchaseOrders>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.PurchaseOrders(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderNumberKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderNumber}', params] as const
}

export function useGetPurchaseOrdersPurchaseOrderNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderIDHistoryKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/History', params] as const
}

export function useGetPurchaseOrdersPurchaseOrderIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPurchaseOrdersPurchaseOrderIDHistoryKey() {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/History', 'PUT'] as const
}

export function usePutPurchaseOrdersPurchaseOrderIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPurchaseOrdersPurchaseOrderIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.PurchaseOrders>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderIDAttachmentsKey(
  params: Parameters<typeof client.PurchaseOrders>[0],
) {
  return ['PurchaseOrders', '/PurchaseOrders/{PurchaseOrderID}/Attachments', params] as const
}

export function useGetPurchaseOrdersPurchaseOrderIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PurchaseOrders(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDKey(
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

export function useGetPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey(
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

export function useGetPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey() {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function usePutPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey() {
  return [
    'PurchaseOrders',
    '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function usePostPurchaseOrdersPurchaseOrderIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.PurchaseOrders>[0],
  params2: Parameters<ReturnType<typeof client.PurchaseOrders>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPurchaseOrdersPurchaseOrderIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.PurchaseOrders>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .PurchaseOrders(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesKey(options?: Parameters<typeof client.Quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Quotes', '/Quotes', keyArgs] as const
}

export function useGetQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuotesKey() {
  return ['Quotes', '/Quotes', 'PUT'] as const
}

export function usePutQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Quotes.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Quotes.put>[0]
      options?: Parameters<typeof client.Quotes.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Quotes.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Quotes.put>[0]
        options?: Parameters<typeof client.Quotes.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Quotes.put>[0]
            options?: Parameters<typeof client.Quotes.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Quotes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesKey() {
  return ['Quotes', '/Quotes', 'POST'] as const
}

export function usePostQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.Quotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Quotes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Quotes.post>[0]
      options?: Parameters<typeof client.Quotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Quotes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Quotes.post>[0]
        options?: Parameters<typeof client.Quotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Quotes.post>[0]
            options?: Parameters<typeof client.Quotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Quotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesQuoteIDKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}', params] as const
}

export function useGetQuotesQuoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuotesQuoteIDKey() {
  return ['Quotes', '/Quotes/{QuoteID}', 'POST'] as const
}

export function usePostQuotesQuoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Quotes>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Quotes>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Quotes>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Quotes>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Quotes>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Quotes>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Quotes(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesQuoteIDHistoryKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}/History', params] as const
}

export function useGetQuotesQuoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuotesQuoteIDHistoryKey() {
  return ['Quotes', '/Quotes/{QuoteID}/History', 'PUT'] as const
}

export function usePutQuotesQuoteIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesQuoteIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Quotes>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Quotes(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesQuoteIDPdfKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}/pdf', params] as const
}

export function useGetQuotesQuoteIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIDPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['pdf']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDPdfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['pdf']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesQuoteIDAttachmentsKey(params: Parameters<typeof client.Quotes>[0]) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments', params] as const
}

export function useGetQuotesQuoteIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Quotes>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Quotes>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesQuoteIDAttachmentsAttachmentIDKey(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{AttachmentID}', params, params2] as const
}

export function useGetQuotesQuoteIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).Attachments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).Attachments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesQuoteIDAttachmentsFileNameKey(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
) {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{FileName}', params, params2] as const
}

export function useGetQuotesQuoteIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).Attachments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesQuoteIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesQuoteIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Quotes(params).Attachments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuotesQuoteIDAttachmentsFileNameKey() {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutQuotesQuoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotesQuoteIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Quotes(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotesQuoteIDAttachmentsFileNameKey() {
  return ['Quotes', '/Quotes/{QuoteID}/Attachments/{FileName}', 'POST'] as const
}

export function usePostQuotesQuoteIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Quotes>[0],
  params2: Parameters<ReturnType<typeof client.Quotes>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotesQuoteIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Quotes>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Quotes(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReceiptsKey(options?: Parameters<typeof client.Receipts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Receipts', '/Receipts', keyArgs] as const
}

export function useGetReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutReceiptsKey() {
  return ['Receipts', '/Receipts', 'PUT'] as const
}

export function usePutReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.Receipts.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Receipts.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Receipts.put>[0]
      options?: Parameters<typeof client.Receipts.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Receipts.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Receipts.put>[0]
        options?: Parameters<typeof client.Receipts.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Receipts.put>[0]
            options?: Parameters<typeof client.Receipts.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.Receipts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReceiptsReceiptIDKey(
  params: Parameters<typeof client.Receipts>[0],
  options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Receipts', '/Receipts/{ReceiptID}', params, keyArgs] as const
}

export function useGetReceiptsReceiptID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceiptsReceiptID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReceiptsReceiptIDKey() {
  return ['Receipts', '/Receipts/{ReceiptID}', 'POST'] as const
}

export function usePostReceiptsReceiptID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Receipts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Receipts>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReceiptsReceiptIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Receipts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Receipts>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Receipts>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Receipts>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Receipts(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReceiptsReceiptIDAttachmentsKey(
  params: Parameters<typeof client.Receipts>[0],
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments', params] as const
}

export function useGetReceiptsReceiptIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Receipts>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceiptsReceiptIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Receipts>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts(params).Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReceiptsReceiptIDAttachmentsAttachmentIDKey(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{AttachmentID}', params, params2] as const
}

export function useGetReceiptsReceiptIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Receipts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceiptsReceiptIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Receipts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReceiptsReceiptIDAttachmentsFileNameKey(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
) {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{FileName}', params, params2] as const
}

export function useGetReceiptsReceiptIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Receipts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceiptsReceiptIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Receipts(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutReceiptsReceiptIDAttachmentsFileNameKey() {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{FileName}', 'PUT'] as const
}

export function usePutReceiptsReceiptIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutReceiptsReceiptIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Receipts(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReceiptsReceiptIDAttachmentsFileNameKey() {
  return ['Receipts', '/Receipts/{ReceiptID}/Attachments/{FileName}', 'POST'] as const
}

export function usePostReceiptsReceiptIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  params2: Parameters<ReturnType<typeof client.Receipts>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReceiptsReceiptIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Receipts>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Receipts(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReceiptsReceiptIDHistoryKey(params: Parameters<typeof client.Receipts>[0]) {
  return ['Receipts', '/Receipts/{ReceiptID}/History', params] as const
}

export function useGetReceiptsReceiptIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Receipts>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceiptsReceiptIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Receipts>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceiptsReceiptIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Receipts(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutReceiptsReceiptIDHistoryKey() {
  return ['Receipts', '/Receipts/{ReceiptID}/History', 'PUT'] as const
}

export function usePutReceiptsReceiptIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutReceiptsReceiptIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Receipts>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.Receipts>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Receipts(params).History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepeatingInvoicesKey(
  options?: Parameters<typeof client.RepeatingInvoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['RepeatingInvoices', '/RepeatingInvoices', keyArgs] as const
}

export function useGetRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.RepeatingInvoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.RepeatingInvoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.RepeatingInvoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.RepeatingInvoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepeatingInvoicesKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices', 'PUT'] as const
}

export function usePutRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RepeatingInvoices.put>[0]
      options?: Parameters<typeof client.RepeatingInvoices.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepeatingInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RepeatingInvoices.put>[0]
        options?: Parameters<typeof client.RepeatingInvoices.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RepeatingInvoices.put>[0]
            options?: Parameters<typeof client.RepeatingInvoices.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.RepeatingInvoices.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepeatingInvoicesKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices', 'POST'] as const
}

export function usePostRepeatingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RepeatingInvoices.post>[0]
      options?: Parameters<typeof client.RepeatingInvoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepeatingInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RepeatingInvoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RepeatingInvoices.post>[0]
        options?: Parameters<typeof client.RepeatingInvoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RepeatingInvoices.post>[0]
            options?: Parameters<typeof client.RepeatingInvoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RepeatingInvoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepeatingInvoicesRepeatingInvoiceIDKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
) {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}', params] as const
}

export function useGetRepeatingInvoicesRepeatingInvoiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.RepeatingInvoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepeatingInvoicesRepeatingInvoiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.RepeatingInvoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepeatingInvoicesRepeatingInvoiceIDKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}', 'POST'] as const
}

export function usePostRepeatingInvoicesRepeatingInvoiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[0]
        options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepeatingInvoicesRepeatingInvoiceIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[0]
        options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[0]
            options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.RepeatingInvoices(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
) {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments',
    params,
  ] as const
}

export function useGetRepeatingInvoicesRepeatingInvoiceIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepeatingInvoicesRepeatingInvoiceIDAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDKey(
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

export function useGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey(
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

export function useGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey() {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    'PUT',
  ] as const
}

export function usePutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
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
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey() {
  return [
    'RepeatingInvoices',
    '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    'POST',
  ] as const
}

export function usePostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  params2: Parameters<ReturnType<typeof client.RepeatingInvoices>['Attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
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
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.RepeatingInvoices>['Attachments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .Attachments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepeatingInvoicesRepeatingInvoiceIDHistoryKey(
  params: Parameters<typeof client.RepeatingInvoices>[0],
) {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}/History', params] as const
}

export function useGetRepeatingInvoicesRepeatingInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.RepeatingInvoices(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepeatingInvoicesRepeatingInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepeatingInvoicesRepeatingInvoiceIDHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.RepeatingInvoices(params).History.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepeatingInvoicesRepeatingInvoiceIDHistoryKey() {
  return ['RepeatingInvoices', '/RepeatingInvoices/{RepeatingInvoiceID}/History', 'PUT'] as const
}

export function usePutRepeatingInvoicesRepeatingInvoiceIDHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.RepeatingInvoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepeatingInvoicesRepeatingInvoiceIDHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.RepeatingInvoices>['History']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[0]
        options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[0]
            options?: Parameters<ReturnType<typeof client.RepeatingInvoices>['History']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .RepeatingInvoices(params)
          .History.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsTenNinetyNineKey(
  options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/TenNinetyNine', keyArgs] as const
}

export function useGetReportsTenNinetyNine<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsTenNinetyNineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.TenNinetyNine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsTenNinetyNine<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.TenNinetyNine.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsTenNinetyNineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Reports.TenNinetyNine.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.TenNinetyNine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsAgedPayablesByContactKey(
  options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/AgedPayablesByContact', keyArgs] as const
}

export function useGetReportsAgedPayablesByContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsAgedPayablesByContactKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.AgedPayablesByContact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsAgedPayablesByContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Reports.AgedPayablesByContact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsAgedPayablesByContactKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Reports.AgedPayablesByContact.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.AgedPayablesByContact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsAgedReceivablesByContactKey(
  options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/AgedReceivablesByContact', keyArgs] as const
}

export function useGetReportsAgedReceivablesByContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsAgedReceivablesByContactKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.AgedReceivablesByContact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsAgedReceivablesByContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Reports.AgedReceivablesByContact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsAgedReceivablesByContactKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Reports.AgedReceivablesByContact.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.AgedReceivablesByContact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsBalanceSheetKey(
  options?: Parameters<typeof client.Reports.BalanceSheet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BalanceSheet', keyArgs] as const
}

export function useGetReportsBalanceSheet<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.BalanceSheet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBalanceSheetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.BalanceSheet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsBalanceSheet<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.BalanceSheet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBalanceSheetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Reports.BalanceSheet.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.BalanceSheet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsBankSummaryKey(
  options?: Parameters<typeof client.Reports.BankSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BankSummary', keyArgs] as const
}

export function useGetReportsBankSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.BankSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBankSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.BankSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsBankSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.BankSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBankSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Reports.BankSummary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.BankSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsReportIDKey(params: Parameters<typeof client.Reports>[0]) {
  return ['Reports', '/Reports/{ReportID}', params] as const
}

export function useGetReportsReportID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsReportID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsBudgetSummaryKey(
  options?: Parameters<typeof client.Reports.BudgetSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/BudgetSummary', keyArgs] as const
}

export function useGetReportsBudgetSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.BudgetSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBudgetSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.BudgetSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsBudgetSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.BudgetSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBudgetSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Reports.BudgetSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.BudgetSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsExecutiveSummaryKey(
  options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/ExecutiveSummary', keyArgs] as const
}

export function useGetReportsExecutiveSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsExecutiveSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.ExecutiveSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsExecutiveSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.ExecutiveSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsExecutiveSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Reports.ExecutiveSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.ExecutiveSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsKey() {
  return ['Reports', '/Reports'] as const
}

export function useGetReports<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReports<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsProfitAndLossKey(
  options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/ProfitAndLoss', keyArgs] as const
}

export function useGetReportsProfitAndLoss<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsProfitAndLossKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.ProfitAndLoss.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsProfitAndLoss<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.ProfitAndLoss.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsProfitAndLossKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Reports.ProfitAndLoss.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.ProfitAndLoss.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsTrialBalanceKey(
  options?: Parameters<typeof client.Reports.TrialBalance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reports', '/Reports/TrialBalance', keyArgs] as const
}

export function useGetReportsTrialBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.TrialBalance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsTrialBalanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.TrialBalance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsTrialBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Reports.TrialBalance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsTrialBalanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Reports.TrialBalance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Reports.TrialBalance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupKey() {
  return ['Setup', '/Setup', 'POST'] as const
}

export function usePostSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.Setup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Setup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Setup.post>[0]
      options?: Parameters<typeof client.Setup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Setup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Setup.post>[0]
        options?: Parameters<typeof client.Setup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Setup.post>[0]
            options?: Parameters<typeof client.Setup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Setup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxRatesKey(options?: Parameters<typeof client.TaxRates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['TaxRates', '/TaxRates', keyArgs] as const
}

export function useGetTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.TaxRates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TaxRates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.TaxRates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.TaxRates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TaxRates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTaxRatesKey() {
  return ['TaxRates', '/TaxRates', 'PUT'] as const
}

export function usePutTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TaxRates.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TaxRates.put>[0]
      options?: Parameters<typeof client.TaxRates.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTaxRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TaxRates.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TaxRates.put>[0]
        options?: Parameters<typeof client.TaxRates.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TaxRates.put>[0]
            options?: Parameters<typeof client.TaxRates.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.TaxRates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTaxRatesKey() {
  return ['TaxRates', '/TaxRates', 'POST'] as const
}

export function usePostTaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.TaxRates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TaxRates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TaxRates.post>[0]
      options?: Parameters<typeof client.TaxRates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaxRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TaxRates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TaxRates.post>[0]
        options?: Parameters<typeof client.TaxRates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TaxRates.post>[0]
            options?: Parameters<typeof client.TaxRates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TaxRates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxRatesTaxTypeKey(params: Parameters<typeof client.TaxRates>[0]) {
  return ['TaxRates', '/TaxRates/{TaxType}', params] as const
}

export function useGetTaxRatesTaxType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.TaxRates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.TaxRates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRatesTaxTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TaxRates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxRatesTaxType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.TaxRates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.TaxRates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRatesTaxTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TaxRates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TaxRates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrackingCategoriesKey(
  options?: Parameters<typeof client.TrackingCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['TrackingCategories', '/TrackingCategories', keyArgs] as const
}

export function useGetTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.TrackingCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TrackingCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.TrackingCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.TrackingCategories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TrackingCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTrackingCategoriesKey() {
  return ['TrackingCategories', '/TrackingCategories', 'PUT'] as const
}

export function usePutTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.TrackingCategories.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TrackingCategories.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TrackingCategories.put>[0]
      options?: Parameters<typeof client.TrackingCategories.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTrackingCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TrackingCategories.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TrackingCategories.put>[0]
        options?: Parameters<typeof client.TrackingCategories.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TrackingCategories.put>[0]
            options?: Parameters<typeof client.TrackingCategories.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.TrackingCategories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingCategoriesTrackingCategoryIDKey(
  params: Parameters<typeof client.TrackingCategories>[0],
) {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}', params] as const
}

export function useGetTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.TrackingCategories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingCategoriesTrackingCategoryIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TrackingCategories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.TrackingCategories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingCategoriesTrackingCategoryIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.TrackingCategories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTrackingCategoriesTrackingCategoryIDKey() {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}', 'POST'] as const
}

export function usePostTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[0]
        options?: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingCategoriesTrackingCategoryIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[0]
        options?: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[0]
            options?: Parameters<ReturnType<typeof client.TrackingCategories>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.TrackingCategories(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTrackingCategoriesTrackingCategoryIDKey() {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}', 'DELETE'] as const
}

export function useDeleteTrackingCategoriesTrackingCategoryID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTrackingCategoriesTrackingCategoryIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.TrackingCategories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .TrackingCategories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTrackingCategoriesTrackingCategoryIDOptionsKey() {
  return ['TrackingCategories', '/TrackingCategories/{TrackingCategoryID}/Options', 'PUT'] as const
}

export function usePutTrackingCategoriesTrackingCategoryIDOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[0]
        options?: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTrackingCategoriesTrackingCategoryIDOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[0]
        options?: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[0]
            options?: Parameters<ReturnType<typeof client.TrackingCategories>['Options']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .TrackingCategories(params)
          .Options.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDKey() {
  return [
    'TrackingCategories',
    '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
    'POST',
  ] as const
}

export function usePostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  params2: Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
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
              ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .TrackingCategories(params)
          .Options(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDKey() {
  return [
    'TrackingCategories',
    '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
    'DELETE',
  ] as const
}

export function useDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.TrackingCategories>[0],
  params2: Parameters<ReturnType<typeof client.TrackingCategories>['Options']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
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
              ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.TrackingCategories>['Options']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .TrackingCategories(params)
          .Options(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIDKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{UserID}', params] as const
}

export function useGetUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
