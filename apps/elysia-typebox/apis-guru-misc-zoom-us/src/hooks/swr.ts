import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getArchiveFilesKey() {
  return ['archive_files'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getH323Key() {
  return ['h323'] as const
}

export function getImKey() {
  return ['im'] as const
}

export function getLiveMeetingsKey() {
  return ['live_meetings'] as const
}

export function getMeetingsKey() {
  return ['meetings'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getPastMeetingsKey() {
  return ['past_meetings'] as const
}

export function getPastWebinarsKey() {
  return ['past_webinars'] as const
}

export function getPhoneKey() {
  return ['phone'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getRoomsKey() {
  return ['rooms'] as const
}

export function getSipPhonesKey() {
  return ['sip_phones'] as const
}

export function getSipTrunkKey() {
  return ['sip_trunk'] as const
}

export function getTrackingFieldsKey() {
  return ['tracking_fields'] as const
}

export function getTspKey() {
  return ['tsp'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebinarsKey() {
  return ['webinars'] as const
}

export function getGetAccountsKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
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
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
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
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.post>[0]
        options?: Parameters<typeof client.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}', params] as const
}

export function useGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdBillingKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}/billing', params] as const
}

export function useGetAccountsAccountIdBilling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBillingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).billing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdBilling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBillingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).billing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountsAccountIdBillingKey() {
  return ['accounts', '/accounts/{accountId}/billing', 'PATCH'] as const
}

export function usePatchAccountsAccountIdBilling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdBillingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).billing.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdBillingInvoicesKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/billing/invoices', params, keyArgs] as const
}

export function useGetAccountsAccountIdBillingInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBillingInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).billing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdBillingInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBillingInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).billing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIdBillingInvoicesInvoiceIdKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/billing/invoices/{invoiceId}',
    params,
    params2,
  ] as const
}

export function useGetAccountsAccountIdBillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBillingInvoicesInvoiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .billing.invoices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdBillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBillingInvoicesInvoiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .billing.invoices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIdLockSettingsKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/lock_settings', params, keyArgs] as const
}

export function useGetAccountsAccountIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdLockSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).lock_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdLockSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).lock_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountsAccountIdLockSettingsKey() {
  return ['accounts', '/accounts/{accountId}/lock_settings', 'PATCH'] as const
}

export function usePatchAccountsAccountIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdLockSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .lock_settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdManagedDomainsKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/managed_domains', params] as const
}

export function useGetAccountsAccountIdManagedDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['managed_domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdManagedDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).managed_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdManagedDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['managed_domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdManagedDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).managed_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountsAccountIdOptionsKey() {
  return ['accounts', '/accounts/{accountId}/options', 'PATCH'] as const
}

export function usePatchAccountsAccountIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).options.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountsAccountIdOwnerKey() {
  return ['accounts', '/accounts/{accountId}/owner', 'PUT'] as const
}

export function usePutAccountsAccountIdOwner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdOwnerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).owner.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountsAccountIdPhoneSettingsKey() {
  return ['accounts', '/accounts/{accountId}/phone/settings', 'PATCH'] as const
}

export function usePatchAccountsAccountIdPhoneSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdPhoneSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['phone']['settings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .phone.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdPhoneSetupKey() {
  return ['accounts', '/accounts/{accountId}/phone/setup', 'POST'] as const
}

export function usePostAccountsAccountIdPhoneSetup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdPhoneSetupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .phone.setup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdPhoneSipTrunkTrunksKey() {
  return ['accounts', '/accounts/{accountId}/phone/sip_trunk/trunks', 'POST'] as const
}

export function usePostAccountsAccountIdPhoneSipTrunkTrunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdPhoneSipTrunkTrunksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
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
              ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .phone.sip_trunk.trunks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdKey() {
  return ['accounts', '/accounts/{accountId}/phone/sip_trunk/trunks/{sipTrunkId}', 'PATCH'] as const
}

export function usePatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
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
                ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .phone.sip_trunk.trunks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdPlansKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}/plans', params] as const
}

export function useGetAccountsAccountIdPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdPlansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdPlansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdPlansKey() {
  return ['accounts', '/accounts/{accountId}/plans', 'POST'] as const
}

export function usePostAccountsAccountIdPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountsAccountIdPlansAddonsKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons', 'PUT'] as const
}

export function usePutAccountsAccountIdPlansAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdPlansAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .plans.addons.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdPlansAddonsKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons', 'POST'] as const
}

export function usePostAccountsAccountIdPlansAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdPlansAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .plans.addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountsAccountIdPlansAddonsStatusKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons/status', 'PATCH'] as const
}

export function usePatchAccountsAccountIdPlansAddonsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdPlansAddonsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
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
              ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .plans.addons.status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountsAccountIdPlansBaseKey() {
  return ['accounts', '/accounts/{accountId}/plans/base', 'PUT'] as const
}

export function usePutAccountsAccountIdPlansBase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdPlansBaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).plans.base.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountsAccountIdPlansBaseStatusKey() {
  return ['accounts', '/accounts/{accountId}/plans/base/status', 'PATCH'] as const
}

export function usePatchAccountsAccountIdPlansBaseStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdPlansBaseStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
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
              ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .plans.base.status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdPlansUsageKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/plans/usage', params] as const
}

export function useGetAccountsAccountIdPlansUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdPlansUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).plans.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdPlansUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdPlansUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).plans.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIdRecordingsKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/recordings', params, keyArgs] as const
}

export function useGetAccountsAccountIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsAccountIdSettingsKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/settings', params, keyArgs] as const
}

export function useGetAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountsAccountIdSettingsKey() {
  return ['accounts', '/accounts/{accountId}/settings', 'PATCH'] as const
}

export function usePatchAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdSettingsVirtualBackgroundsKey() {
  return ['accounts', '/accounts/{accountId}/settings/virtual_backgrounds', 'POST'] as const
}

export function usePostAccountsAccountIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdSettingsVirtualBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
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
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .settings.virtual_backgrounds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdSettingsVirtualBackgroundsKey() {
  return ['accounts', '/accounts/{accountId}/settings/virtual_backgrounds', 'DELETE'] as const
}

export function useDeleteAccountsAccountIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdSettingsVirtualBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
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
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .settings.virtual_backgrounds.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdSipTrunkCalloutCountriesKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/sip_trunk/callout_countries', params] as const
}

export function useGetAccountsAccountIdSipTrunkCalloutCountries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSipTrunkCalloutCountriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.callout_countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdSipTrunkCalloutCountries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSipTrunkCalloutCountriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.callout_countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdSipTrunkCalloutCountriesKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/callout_countries', 'POST'] as const
}

export function usePostAccountsAccountIdSipTrunkCalloutCountries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdSipTrunkCalloutCountriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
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
              ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.callout_countries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdKey() {
  return [
    'accounts',
    '/accounts/{accountId}/sip_trunk/callout_countries/{countryId}',
    'DELETE',
  ] as const
}

export function useDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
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
                ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.callout_countries(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdSipTrunkInternalNumbersKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/sip_trunk/internal_numbers', params, keyArgs] as const
}

export function useGetAccountsAccountIdSipTrunkInternalNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSipTrunkInternalNumbersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.internal_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdSipTrunkInternalNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSipTrunkInternalNumbersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.internal_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdSipTrunkInternalNumbersKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/internal_numbers', 'POST'] as const
}

export function usePostAccountsAccountIdSipTrunkInternalNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdSipTrunkInternalNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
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
              ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.internal_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdKey() {
  return [
    'accounts',
    '/accounts/{accountId}/sip_trunk/internal_numbers/{numberId}',
    'DELETE',
  ] as const
}

export function useDeleteAccountsAccountIdSipTrunkInternalNumbersNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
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
                ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.internal_numbers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdSipTrunkNumbersKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/numbers', 'POST'] as const
}

export function usePostAccountsAccountIdSipTrunkNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdSipTrunkNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdSipTrunkNumbersKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/numbers', 'DELETE'] as const
}

export function useDeleteAccountsAccountIdSipTrunkNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdSipTrunkNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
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
              ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.numbers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountsAccountIdSipTrunkSettingsKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/settings', 'PATCH'] as const
}

export function usePatchAccountsAccountIdSipTrunkSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdSipTrunkSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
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
              ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdSipTrunkTrunksKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks', params] as const
}

export function useGetAccountsAccountIdSipTrunkTrunks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSipTrunkTrunksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).sip_trunk.trunks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdSipTrunkTrunks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSipTrunkTrunksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).sip_trunk.trunks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdSipTrunkTrunksKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks', 'POST'] as const
}

export function usePostAccountsAccountIdSipTrunkTrunks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdSipTrunkTrunksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.trunks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks/{trunkId}', 'DELETE'] as const
}

export function useDeleteAccountsAccountIdSipTrunkTrunksTrunkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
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
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .sip_trunk.trunks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdTrustedDomainsKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/trusted_domains', params] as const
}

export function useGetAccountsAccountIdTrustedDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['trusted_domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdTrustedDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).trusted_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdTrustedDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['trusted_domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdTrustedDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).trusted_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIdUsersUserIdAccountKey() {
  return ['accounts', '/accounts/{accountId}/users/{userId}/account', 'PUT'] as const
}

export function usePutAccountsAccountIdUsersUserIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdUsersUserIdAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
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
              ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .users(params2)
          .account.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDownloadBillingInvoicesInvoiceIdKey(
  params: Parameters<typeof client.api.download.billing.invoices>[0],
) {
  return ['api', '/api/download/billing/invoices/{invoiceId}', params] as const
}

export function useGetApiDownloadBillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.download.billing.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.download.billing.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDownloadBillingInvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.download.billing
          .invoices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDownloadBillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.download.billing.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.download.billing.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDownloadBillingInvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.download.billing
          .invoices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArchiveFilesKey(options?: Parameters<typeof client.archive_files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive_files', '/archive_files', keyArgs] as const
}

export function useGetArchiveFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.archive_files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.archive_files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArchiveFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.archive_files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArchiveFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.archive_files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.archive_files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArchiveFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.archive_files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChatChannelsChannelIdKey(params: Parameters<typeof client.chat.channels>[0]) {
  return ['chat', '/chat/channels/{channelId}', params] as const
}

export function useGetChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChatChannelsChannelIdKey() {
  return ['chat', '/chat/channels/{channelId}', 'DELETE'] as const
}

export function useDeleteChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.channels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchChatChannelsChannelIdKey() {
  return ['chat', '/chat/channels/{channelId}', 'PATCH'] as const
}

export function usePatchChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.chat.channels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchChatChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.chat.channels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.chat.channels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.chat.channels>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.channels(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatChannelsChannelIdMembersMeKey() {
  return ['chat', '/chat/channels/{channelId}/members/me', 'POST'] as const
}

export function usePostChatChannelsChannelIdMembersMe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatChannelsChannelIdMembersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.chat.channels>['members']['me']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .channels(params)
          .members.me.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChatChannelsChannelIdMembersMeKey() {
  return ['chat', '/chat/channels/{channelId}/members/me', 'DELETE'] as const
}

export function useDeleteChatChannelsChannelIdMembersMe<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatChannelsChannelIdMembersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.chat.channels>['members']['me']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .channels(params)
          .members.me.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChatChannelsChannelIdMembersMemberIdKey() {
  return ['chat', '/chat/channels/{channelId}/members/{memberId}', 'DELETE'] as const
}

export function useDeleteChatChannelsChannelIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  params2: Parameters<ReturnType<typeof client.chat.channels>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatChannelsChannelIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .channels(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatUsersMeContactsKey(
  options?: Parameters<typeof client.chat.users.me.contacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/me/contacts', keyArgs] as const
}

export function useGetChatUsersMeContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.chat.users.me.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersMeContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users.me.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatUsersMeContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.chat.users.me.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersMeContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users.me.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChatUsersMeContactsContactIdKey(
  params: Parameters<typeof client.chat.users.me.contacts>[0],
  options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/me/contacts/{contactId}', params, keyArgs] as const
}

export function useGetChatUsersMeContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users.me.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersMeContactsContactIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users.me.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatUsersMeContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users.me.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersMeContactsContactIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users.me.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChatUsersUserIdChannelsKey(
  params: Parameters<typeof client.chat.users>[0],
  options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/{userId}/channels', params, keyArgs] as const
}

export function useGetChatUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatUsersUserIdChannelsKey() {
  return ['chat', '/chat/users/{userId}/channels', 'POST'] as const
}

export function usePostChatUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatUsersUserIdChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.users(params).channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatUsersUserIdChannelsChannelIdKey(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
) {
  return ['chat', '/chat/users/{userId}/channels/{channelId}', params, params2] as const
}

export function useGetChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdChannelsChannelIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users(params).channels(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdChannelsChannelIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users(params).channels(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChatUsersUserIdChannelsChannelIdKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}', 'DELETE'] as const
}

export function useDeleteChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatUsersUserIdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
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
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .users(params)
          .channels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchChatUsersUserIdChannelsChannelIdKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}', 'PATCH'] as const
}

export function usePatchChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchChatUsersUserIdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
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
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .users(params)
          .channels(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatUsersUserIdChannelsChannelIdMembersKey(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'chat',
    '/chat/users/{userId}/channels/{channelId}/members',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetChatUsersUserIdChannelsChannelIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdChannelsChannelIdMembersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat
          .users(params)
          .channels(params2)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatUsersUserIdChannelsChannelIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdChannelsChannelIdMembersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat
          .users(params)
          .channels(params2)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatUsersUserIdChannelsChannelIdMembersKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}/members', 'POST'] as const
}

export function usePostChatUsersUserIdChannelsChannelIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatUsersUserIdChannelsChannelIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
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
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .users(params)
          .channels(params2)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}/members/{memberId}', 'DELETE'] as const
}

export function useDeleteChatUsersUserIdChannelsChannelIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
          >['delete']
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
                ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .users(params)
          .channels(params2)
          .members(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatUsersUserIdMessagesKey(
  params: Parameters<typeof client.chat.users>[0],
  options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/{userId}/messages', params, keyArgs] as const
}

export function useGetChatUsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatUsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatUsersUserIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.users(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatUsersUserIdMessagesKey() {
  return ['chat', '/chat/users/{userId}/messages', 'POST'] as const
}

export function usePostChatUsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatUsersUserIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.users(params).messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutChatUsersUserIdMessagesMessageIdKey() {
  return ['chat', '/chat/users/{userId}/messages/{messageId}', 'PUT'] as const
}

export function usePutChatUsersUserIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChatUsersUserIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .users(params)
          .messages(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChatUsersUserIdMessagesMessageIdKey() {
  return ['chat', '/chat/users/{userId}/messages/{messageId}', 'DELETE'] as const
}

export function useDeleteChatUsersUserIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatUsersUserIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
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
              ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.chat
          .users(params)
          .messages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsKey(options: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function useGetContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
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
      Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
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
      Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsKey() {
  return ['groups', '/groups'] as const
}

export function useGetGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupsKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.groups.post>[0]
        options?: Parameters<typeof client.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupIdKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{groupId}', params] as const
}

export function useGetGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGroupsGroupIdKey() {
  return ['groups', '/groups/{groupId}', 'DELETE'] as const
}

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGroupsGroupIdKey() {
  return ['groups', '/groups/{groupId}', 'PATCH'] as const
}

export function usePatchGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupIdLockSettingsKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/lock_settings', params, keyArgs] as const
}

export function useGetGroupsGroupIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdLockSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).lock_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdLockSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).lock_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchGroupsGroupIdLockSettingsKey() {
  return ['groups', '/groups/{groupId}/lock_settings', 'PATCH'] as const
}

export function usePatchGroupsGroupIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupsGroupIdLockSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          .lock_settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupIdMembersKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/members', params, keyArgs] as const
}

export function useGetGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupsGroupIdMembersKey() {
  return ['groups', '/groups/{groupId}/members', 'POST'] as const
}

export function usePostGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGroupsGroupIdMembersMemberIdKey() {
  return ['groups', '/groups/{groupId}/members/{memberId}', 'DELETE'] as const
}

export function useDeleteGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsGroupIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGroupsGroupIdMembersMemberIdKey() {
  return ['groups', '/groups/{groupId}/members/{memberId}', 'PATCH'] as const
}

export function usePatchGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupsGroupIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['members']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          .members(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupIdSettingsKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/settings', params, keyArgs] as const
}

export function useGetGroupsGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchGroupsGroupIdSettingsKey() {
  return ['groups', '/groups/{groupId}/settings', 'PATCH'] as const
}

export function usePatchGroupsGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupsGroupIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsGroupIdSettingsVirtualBackgroundsKey() {
  return ['groups', '/groups/{groupId}/settings/virtual_backgrounds', 'POST'] as const
}

export function usePostGroupsGroupIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsGroupIdSettingsVirtualBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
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
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          .settings.virtual_backgrounds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGroupsGroupIdSettingsVirtualBackgroundsKey() {
  return ['groups', '/groups/{groupId}/settings/virtual_backgrounds', 'DELETE'] as const
}

export function useDeleteGroupsGroupIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsGroupIdSettingsVirtualBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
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
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          .settings.virtual_backgrounds.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetH323DevicesKey(options?: Parameters<typeof client.h323.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['h323', '/h323/devices', keyArgs] as const
}

export function useGetH323Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.h323.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetH323DevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.h323.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetH323Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.h323.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetH323DevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.h323.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostH323DevicesKey() {
  return ['h323', '/h323/devices', 'POST'] as const
}

export function usePostH323Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.h323.devices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.h323.devices.post>[0]
      options?: Parameters<typeof client.h323.devices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostH323DevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.h323.devices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.h323.devices.post>[0]
        options?: Parameters<typeof client.h323.devices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.h323.devices.post>[0]
            options?: Parameters<typeof client.h323.devices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.h323.devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteH323DevicesDeviceIdKey() {
  return ['h323', '/h323/devices/{deviceId}', 'DELETE'] as const
}

export function useDeleteH323DevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.h323.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteH323DevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.h323.devices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchH323DevicesDeviceIdKey() {
  return ['h323', '/h323/devices/{deviceId}', 'PATCH'] as const
}

export function usePatchH323DevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.h323.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.h323.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.h323.devices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchH323DevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.h323.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.h323.devices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.h323.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.h323.devices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.h323.devices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImChatMessagesKey() {
  return ['im', '/im/chat/messages', 'POST'] as const
}

export function usePostImChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.im.chat.messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.im.chat.messages.post>[0]
      options?: Parameters<typeof client.im.chat.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImChatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.im.chat.messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.im.chat.messages.post>[0]
        options?: Parameters<typeof client.im.chat.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.im.chat.messages.post>[0]
            options?: Parameters<typeof client.im.chat.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.chat.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutImChatMessagesMessageIdKey() {
  return ['im', '/im/chat/messages/{message_id}', 'PUT'] as const
}

export function usePutImChatMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.chat.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImChatMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.chat.messages(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteImChatMessagesMessageIdKey() {
  return ['im', '/im/chat/messages/{message_id}', 'DELETE'] as const
}

export function useDeleteImChatMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.chat.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteImChatMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.chat.messages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImChatSessionsKey(
  options: Parameters<typeof client.im.chat.sessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/chat/sessions', keyArgs] as const
}

export function useGetImChatSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.sessions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.im.chat.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImChatSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.chat.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImChatSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.sessions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.im.chat.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImChatSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.chat.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImChatSessionsSessionIdKey(
  params: Parameters<typeof client.im.chat.sessions>[0],
  options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/chat/sessions/{sessionId}', params, keyArgs] as const
}

export function useGetImChatSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.chat.sessions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImChatSessionsSessionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.chat.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImChatSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.chat.sessions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImChatSessionsSessionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.chat.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImGroupsKey() {
  return ['im', '/im/groups'] as const
}

export function useGetImGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.im.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.im.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostImGroupsKey() {
  return ['im', '/im/groups', 'POST'] as const
}

export function usePostImGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.im.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.im.groups.post>[0]
      options?: Parameters<typeof client.im.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.im.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.im.groups.post>[0]
        options?: Parameters<typeof client.im.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.im.groups.post>[0]
            options?: Parameters<typeof client.im.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImGroupsGroupIdKey(params: Parameters<typeof client.im.groups>[0]) {
  return ['im', '/im/groups/{groupId}', params] as const
}

export function useGetImGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.im.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.im.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteImGroupsGroupIdKey() {
  return ['im', '/im/groups/{groupId}', 'DELETE'] as const
}

export function useDeleteImGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.im.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.im.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteImGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.im.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.im.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.im.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.im.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchImGroupsGroupIdKey() {
  return ['im', '/im/groups/{groupId}', 'PATCH'] as const
}

export function usePatchImGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.im.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchImGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.im.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.im.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.im.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImGroupsGroupIdMembersKey(
  params: Parameters<typeof client.im.groups>[0],
  options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/groups/{groupId}/members', params, keyArgs] as const
}

export function useGetImGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImGroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImGroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostImGroupsGroupIdMembersKey() {
  return ['im', '/im/groups/{groupId}/members', 'POST'] as const
}

export function usePostImGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImGroupsGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.groups(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteImGroupsGroupIdMembersMemberIdKey() {
  return ['im', '/im/groups/{groupId}/members/{memberId}', 'DELETE'] as const
}

export function useDeleteImGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  params2: Parameters<ReturnType<typeof client.im.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteImGroupsGroupIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.im
          .groups(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImUsersMeChatMessagesKey() {
  return ['im', '/im/users/me/chat/messages', 'POST'] as const
}

export function usePostImUsersMeChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.im.users.me.chat.messages.post>[0]
      options?: Parameters<typeof client.im.users.me.chat.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImUsersMeChatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.im.users.me.chat.messages.post>[0]
        options?: Parameters<typeof client.im.users.me.chat.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.im.users.me.chat.messages.post>[0]
            options?: Parameters<typeof client.im.users.me.chat.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.im.users.me.chat.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImUsersUserIdChatMessagesKey(
  params: Parameters<typeof client.im.users>[0],
  options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/users/{userId}/chat/messages', params, keyArgs] as const
}

export function useGetImUsersUserIdChatMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImUsersUserIdChatMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.users(params).chat.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImUsersUserIdChatMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImUsersUserIdChatMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.im.users(params).chat.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchLiveMeetingsMeetingIdEventsKey() {
  return ['live_meetings', '/live_meetings/{meetingId}/events', 'PATCH'] as const
}

export function usePatchLiveMeetingsMeetingIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.live_meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLiveMeetingsMeetingIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .live_meetings(params)
          .events.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}', params, keyArgs] as const
}

export function useGetMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdKey() {
  return ['meetings', '/meetings/{meetingId}', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMeetingsMeetingIdKey() {
  return ['meetings', '/meetings/{meetingId}', 'PATCH'] as const
}

export function usePatchMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMeetingsMeetingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdBatchPollsKey() {
  return ['meetings', '/meetings/{meetingId}/batch_polls', 'POST'] as const
}

export function usePostMeetingsMeetingIdBatchPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdBatchPollsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .batch_polls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdInvitationKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/invitation', params] as const
}

export function useGetMeetingsMeetingIdInvitation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['invitation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdInvitationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdInvitation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['invitation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdInvitationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdLivestreamKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/livestream', params] as const
}

export function useGetMeetingsMeetingIdLivestream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['livestream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdLivestreamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).livestream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdLivestream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['livestream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdLivestreamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).livestream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMeetingsMeetingIdLivestreamKey() {
  return ['meetings', '/meetings/{meetingId}/livestream', 'PATCH'] as const
}

export function usePatchMeetingsMeetingIdLivestream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMeetingsMeetingIdLivestreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .livestream.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMeetingsMeetingIdLivestreamStatusKey() {
  return ['meetings', '/meetings/{meetingId}/livestream/status', 'PATCH'] as const
}

export function usePatchMeetingsMeetingIdLivestreamStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMeetingsMeetingIdLivestreamStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['livestream']['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .livestream.status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdPollsKey(params: Parameters<typeof client.meetings>[0]) {
  return ['meetings', '/meetings/{meetingId}/polls', params] as const
}

export function useGetMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdPollsKey() {
  return ['meetings', '/meetings/{meetingId}/polls', 'POST'] as const
}

export function usePostMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdPollsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings(params).polls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdPollsPollIdKey(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
) {
  return ['meetings', '/meetings/{meetingId}/polls/{pollId}', params, params2] as const
}

export function useGetMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdPollsPollIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).polls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdPollsPollIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).polls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMeetingsMeetingIdPollsPollIdKey() {
  return ['meetings', '/meetings/{meetingId}/polls/{pollId}', 'PUT'] as const
}

export function usePutMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeetingsMeetingIdPollsPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .polls(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdPollsPollIdKey() {
  return ['meetings', '/meetings/{meetingId}/polls/{pollId}', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdPollsPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .polls(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdRecordingsKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/recordings', params, keyArgs] as const
}

export function useGetMeetingsMeetingIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdRecordingsKey() {
  return ['meetings', '/meetings/{meetingId}/recordings', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdRecordingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdRecordingsRegistrantsKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/recordings/registrants', params, keyArgs] as const
}

export function useGetMeetingsMeetingIdRecordingsRegistrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsRegistrantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdRecordingsRegistrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsRegistrantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdRecordingsRegistrantsKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants', 'POST'] as const
}

export function usePostMeetingsMeetingIdRecordingsRegistrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdRecordingsRegistrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['post']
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
              ReturnType<typeof client.meetings>['recordings']['registrants']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdRecordingsRegistrantsQuestionsKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants/questions', params] as const
}

export function useGetMeetingsMeetingIdRecordingsRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsRegistrantsQuestionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdRecordingsRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsRegistrantsQuestionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants/questions', 'PATCH'] as const
}

export function usePatchMeetingsMeetingIdRecordingsRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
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
              ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.questions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMeetingsMeetingIdRecordingsRegistrantsStatusKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants/status', 'PUT'] as const
}

export function usePutMeetingsMeetingIdRecordingsRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeetingsMeetingIdRecordingsRegistrantsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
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
              ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings.registrants.status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdRecordingsSettingsKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/recordings/settings', params] as const
}

export function useGetMeetingsMeetingIdRecordingsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).recordings.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdRecordingsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRecordingsSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).recordings.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMeetingsMeetingIdRecordingsSettingsKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/settings', 'PATCH'] as const
}

export function usePatchMeetingsMeetingIdRecordingsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['settings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMeetingsMeetingIdRecordingsSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['recordings']['settings']['patch']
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
              ReturnType<typeof client.meetings>['recordings']['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['settings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMeetingsMeetingIdRecordingsStatusKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/status', 'PUT'] as const
}

export function usePutMeetingsMeetingIdRecordingsStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeetingsMeetingIdRecordingsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings.status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdRecordingsRecordingIdKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/{recordingId}', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingIdRecordingsRecordingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['recordings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdRecordingsRecordingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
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
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMeetingsMeetingIdRecordingsRecordingIdStatusKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/{recordingId}/status', 'PUT'] as const
}

export function usePutMeetingsMeetingIdRecordingsRecordingIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['recordings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeetingsMeetingIdRecordingsRecordingIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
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
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .recordings(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdRegistrantsKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/registrants', params, keyArgs] as const
}

export function useGetMeetingsMeetingIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRegistrantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).registrants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRegistrantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).registrants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdRegistrantsKey() {
  return ['meetings', '/meetings/{meetingId}/registrants', 'POST'] as const
}

export function usePostMeetingsMeetingIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdRegistrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .registrants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdRegistrantsQuestionsKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/registrants/questions', params] as const
}

export function useGetMeetingsMeetingIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRegistrantsQuestionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .registrants.questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdRegistrantsQuestionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .registrants.questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMeetingsMeetingIdRegistrantsQuestionsKey() {
  return ['meetings', '/meetings/{meetingId}/registrants/questions', 'PATCH'] as const
}

export function usePatchMeetingsMeetingIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['registrants']['questions']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMeetingsMeetingIdRegistrantsQuestionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.meetings>['registrants']['questions']['patch']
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
              ReturnType<typeof client.meetings>['registrants']['questions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['registrants']['questions']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .registrants.questions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMeetingsMeetingIdRegistrantsStatusKey() {
  return ['meetings', '/meetings/{meetingId}/registrants/status', 'PUT'] as const
}

export function usePutMeetingsMeetingIdRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeetingsMeetingIdRegistrantsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['registrants']['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .registrants.status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdRegistrantsRegistrantIdKey() {
  return ['meetings', '/meetings/{meetingId}/registrants/{registrantId}', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['registrants']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdRegistrantsRegistrantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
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
              ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .registrants(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMeetingsMeetingIdStatusKey() {
  return ['meetings', '/meetings/{meetingId}/status', 'PUT'] as const
}

export function usePutMeetingsMeetingIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeetingsMeetingIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetricsClientFeedbackKey(
  options: Parameters<typeof client.metrics.client.feedback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/feedback', keyArgs] as const
}

export function useGetMetricsClientFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.client.feedback.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.client.feedback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsClientFeedbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.client.feedback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsClientFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.client.feedback.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.client.feedback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsClientFeedbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.client.feedback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsClientFeedbackFeedbackIdKey(
  params: Parameters<typeof client.metrics.client.feedback>[0],
  options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/feedback/{feedbackId}', params, keyArgs] as const
}

export function useGetMetricsClientFeedbackFeedbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.client.feedback>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsClientFeedbackFeedbackIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.client.feedback(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsClientFeedbackFeedbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.client.feedback>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsClientFeedbackFeedbackIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.client.feedback(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsClientSatisfactionKey(
  options?: Parameters<typeof client.metrics.client.satisfaction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/satisfaction', keyArgs] as const
}

export function useGetMetricsClientSatisfaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.client.satisfaction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsClientSatisfactionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.client.satisfaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsClientSatisfaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.client.satisfaction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsClientSatisfactionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.client.satisfaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsCrcKey(options: Parameters<typeof client.metrics.crc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/crc', keyArgs] as const
}

export function useGetMetricsCrc<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.crc.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.crc.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsCrcKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.crc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsCrc<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.crc.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.crc.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsCrcKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.crc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsImKey(options: Parameters<typeof client.metrics.im.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/im', keyArgs] as const
}

export function useGetMetricsIm<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.im.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.im.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsImKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.im.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsIm<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.im.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.im.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsImKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.im.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsIssuesZoomroomsKey(
  options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/issues/zoomrooms', keyArgs] as const
}

export function useGetMetricsIssuesZoomrooms<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsIssuesZoomroomsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.issues.zoomrooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsIssuesZoomrooms<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsIssuesZoomroomsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.issues.zoomrooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsIssuesZoomroomsZoomroomIdKey(
  params: Parameters<typeof client.metrics.issues.zoomrooms>[0],
  options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/issues/zoomrooms/{zoomroomId}', params, keyArgs] as const
}

export function useGetMetricsIssuesZoomroomsZoomroomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.issues.zoomrooms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsIssuesZoomroomsZoomroomIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.issues.zoomrooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsIssuesZoomroomsZoomroomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.issues.zoomrooms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsIssuesZoomroomsZoomroomIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.issues.zoomrooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsKey(
  options: Parameters<typeof client.metrics.meetings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings', keyArgs] as const
}

export function useGetMetricsMeetings<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.meetings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.meetings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetings<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.meetings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.meetings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsMeetingIdKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}', params, keyArgs] as const
}

export function useGetMetricsMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsMeetingIdParticipantsKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}/participants', params, keyArgs] as const
}

export function useGetMetricsMeetingsMeetingIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetingsMeetingIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsMeetingIdParticipantsQosKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}/participants/qos', params, keyArgs] as const
}

export function useGetMetricsMeetingsMeetingIdParticipantsQos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsQosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetingsMeetingIdParticipantsQos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsQosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsMeetingIdParticipantsSatisfactionKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants/satisfaction',
    params,
    keyArgs,
  ] as const
}

export function useGetMetricsMeetingsMeetingIdParticipantsSatisfaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsSatisfactionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.satisfaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetingsMeetingIdParticipantsSatisfaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsSatisfactionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.satisfaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsMeetingIdParticipantsSharingKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}/participants/sharing', params, keyArgs] as const
}

export function useGetMetricsMeetingsMeetingIdParticipantsSharing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsSharingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.sharing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetingsMeetingIdParticipantsSharing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsSharingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants.sharing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsMeetingsMeetingIdParticipantsParticipantIdQosKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  params2: Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants/{participantId}/qos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMetricsMeetingsMeetingIdParticipantsParticipantIdQos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  params2: Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsParticipantIdQosKey(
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
            ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants(params2)
          .qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsMeetingsMeetingIdParticipantsParticipantIdQos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  params2: Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsMeetingsMeetingIdParticipantsParticipantIdQosKey(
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
            ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .meetings(params)
          .participants(params2)
          .qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsKey(
  options: Parameters<typeof client.metrics.webinars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars', keyArgs] as const
}

export function useGetMetricsWebinars<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.webinars.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.webinars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.webinars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinars<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.webinars.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.webinars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.webinars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsWebinarIdKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}', params, keyArgs] as const
}

export function useGetMetricsWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.webinars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.webinars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsWebinarIdParticipantsKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}/participants', params, keyArgs] as const
}

export function useGetMetricsWebinarsWebinarIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinarsWebinarIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsWebinarIdParticipantsQosKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}/participants/qos', params, keyArgs] as const
}

export function useGetMetricsWebinarsWebinarIdParticipantsQos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsQosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinarsWebinarIdParticipantsQos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsQosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsWebinarIdParticipantsSatisfactionKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants/satisfaction',
    params,
    keyArgs,
  ] as const
}

export function useGetMetricsWebinarsWebinarIdParticipantsSatisfaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsSatisfactionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.satisfaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinarsWebinarIdParticipantsSatisfaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsSatisfactionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.satisfaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsWebinarIdParticipantsSharingKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}/participants/sharing', params, keyArgs] as const
}

export function useGetMetricsWebinarsWebinarIdParticipantsSharing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsSharingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.sharing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinarsWebinarIdParticipantsSharing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsSharingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants.sharing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsWebinarsWebinarIdParticipantsParticipantIdQosKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  params2: Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants/{participantId}/qos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMetricsWebinarsWebinarIdParticipantsParticipantIdQos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  params2: Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsParticipantIdQosKey(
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
            ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants(params2)
          .qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsWebinarsWebinarIdParticipantsParticipantIdQos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  params2: Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsWebinarsWebinarIdParticipantsParticipantIdQosKey(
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
            ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics
          .webinars(params)
          .participants(params2)
          .qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsZoomroomsKey(
  options?: Parameters<typeof client.metrics.zoomrooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms', keyArgs] as const
}

export function useGetMetricsZoomrooms<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.zoomrooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsZoomroomsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.zoomrooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsZoomrooms<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.zoomrooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsZoomroomsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.zoomrooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsZoomroomsIssuesKey(
  options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms/issues', keyArgs] as const
}

export function useGetMetricsZoomroomsIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsZoomroomsIssuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.zoomrooms.issues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsZoomroomsIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsZoomroomsIssuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.zoomrooms.issues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsZoomroomsZoomroomIdKey(
  params: Parameters<typeof client.metrics.zoomrooms>[0],
  options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms/{zoomroomId}', params, keyArgs] as const
}

export function useGetMetricsZoomroomsZoomroomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.zoomrooms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsZoomroomsZoomroomIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.zoomrooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsZoomroomsZoomroomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.zoomrooms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsZoomroomsZoomroomIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.zoomrooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastMeetingsMeetingIdFilesKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingId}/files', params] as const
}

export function useGetPastMeetingsMeetingIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastMeetingsMeetingIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastMeetingsMeetingIdInstancesKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingId}/instances', params] as const
}

export function useGetPastMeetingsMeetingIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastMeetingsMeetingIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastMeetingsMeetingIdPollsKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingId}/polls', params] as const
}

export function useGetPastMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastMeetingsMeetingUUIDKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingUUID}', params] as const
}

export function useGetPastMeetingsMeetingUUID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastMeetingsMeetingUUID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastMeetingsMeetingUUIDParticipantsKey(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['past_meetings', '/past_meetings/{meetingUUID}/participants', params, keyArgs] as const
}

export function useGetPastMeetingsMeetingUUIDParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingUUIDParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastMeetingsMeetingUUIDParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastMeetingsMeetingUUIDParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_meetings(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastWebinarsWebinarUUIDAbsenteesKey(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['past_webinars', '/past_webinars/{WebinarUUID}/absentees', params, keyArgs] as const
}

export function useGetPastWebinarsWebinarUUIDAbsentees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarUUIDAbsenteesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).absentees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastWebinarsWebinarUUIDAbsentees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarUUIDAbsenteesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).absentees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastWebinarsWebinarIdFilesKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/files', params] as const
}

export function useGetPastWebinarsWebinarIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastWebinarsWebinarIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastWebinarsWebinarIdInstancesKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/instances', params] as const
}

export function useGetPastWebinarsWebinarIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastWebinarsWebinarIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastWebinarsWebinarIdParticipantsKey(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['past_webinars', '/past_webinars/{webinarId}/participants', params, keyArgs] as const
}

export function useGetPastWebinarsWebinarIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastWebinarsWebinarIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastWebinarsWebinarIdPollsKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/polls', params] as const
}

export function useGetPastWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPastWebinarsWebinarIdQaKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/qa', params] as const
}

export function useGetPastWebinarsWebinarIdQa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['qa']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdQaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).qa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPastWebinarsWebinarIdQa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.past_webinars>['qa']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPastWebinarsWebinarIdQaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.past_webinars(params).qa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneAutoReceptionistsKey() {
  return ['phone', '/phone/auto_receptionists', 'POST'] as const
}

export function usePostPhoneAutoReceptionists<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.auto_receptionists.post>[0]
      options?: Parameters<typeof client.phone.auto_receptionists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneAutoReceptionistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.auto_receptionists.post>[0]
        options?: Parameters<typeof client.phone.auto_receptionists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.auto_receptionists.post>[0]
            options?: Parameters<typeof client.phone.auto_receptionists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.auto_receptionists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneAutoReceptionistsAutoReceptionistIdKey() {
  return ['phone', '/phone/auto_receptionists/{autoReceptionistId}', 'PATCH'] as const
}

export function usePatchPhoneAutoReceptionistsAutoReceptionistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.auto_receptionists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneAutoReceptionistsAutoReceptionistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .auto_receptionists(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersKey() {
  return ['phone', '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers', 'POST'] as const
}

export function usePostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.auto_receptionists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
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
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .auto_receptionists(params)
          .phone_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersKey() {
  return [
    'phone',
    '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers',
    'DELETE',
  ] as const
}

export function useDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.auto_receptionists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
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
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .auto_receptionists(params)
          .phone_numbers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdKey() {
  return [
    'phone',
    '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers/{phoneNumberId}',
    'DELETE',
  ] as const
}

export function useDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.auto_receptionists>[0],
  params2: Parameters<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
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
                ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .auto_receptionists(params)
          .phone_numbers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneBlockedListKey(
  options?: Parameters<typeof client.phone.blocked_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/blocked_list', keyArgs] as const
}

export function useGetPhoneBlockedList<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.blocked_list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.blocked_list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneBlockedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.blocked_list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.blocked_list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneBlockedList<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.blocked_list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.blocked_list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneBlockedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.blocked_list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.blocked_list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneBlockedListKey() {
  return ['phone', '/phone/blocked_list', 'POST'] as const
}

export function usePostPhoneBlockedList<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.blocked_list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.blocked_list.post>[0]
      options?: Parameters<typeof client.phone.blocked_list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneBlockedListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.blocked_list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.blocked_list.post>[0]
        options?: Parameters<typeof client.phone.blocked_list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.blocked_list.post>[0]
            options?: Parameters<typeof client.phone.blocked_list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.blocked_list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneBlockedListBlockedListIdKey(
  params: Parameters<typeof client.phone.blocked_list>[0],
) {
  return ['phone', '/phone/blocked_list/{blockedListId}', params] as const
}

export function useGetPhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.blocked_list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.blocked_list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneBlockedListBlockedListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.blocked_list(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.blocked_list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.blocked_list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneBlockedListBlockedListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.blocked_list(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneBlockedListBlockedListIdKey() {
  return ['phone', '/phone/blocked_list/{blockedListId}', 'DELETE'] as const
}

export function useDeletePhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.blocked_list>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneBlockedListBlockedListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .blocked_list(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneBlockedListBlockedListIdKey() {
  return ['phone', '/phone/blocked_list/{blockedListId}', 'PATCH'] as const
}

export function usePatchPhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.blocked_list>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneBlockedListBlockedListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.blocked_list(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneByocNumbersKey() {
  return ['phone', '/phone/byoc_numbers', 'POST'] as const
}

export function usePostPhoneByocNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.byoc_numbers.post>[0]
      options?: Parameters<typeof client.phone.byoc_numbers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneByocNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.byoc_numbers.post>[0]
        options?: Parameters<typeof client.phone.byoc_numbers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.byoc_numbers.post>[0]
            options?: Parameters<typeof client.phone.byoc_numbers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.byoc_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneCallLogsKey(options?: Parameters<typeof client.phone.call_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_logs', keyArgs] as const
}

export function useGetPhoneCallLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.call_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCallLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.call_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneCallQueuesKey(
  options?: Parameters<typeof client.phone.call_queues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_queues', keyArgs] as const
}

export function useGetPhoneCallQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.call_queues.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.call_queues.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.call_queues.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCallQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.call_queues.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.call_queues.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.call_queues.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneCallQueuesKey() {
  return ['phone', '/phone/call_queues', 'POST'] as const
}

export function usePostPhoneCallQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.call_queues.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.call_queues.post>[0]
      options?: Parameters<typeof client.phone.call_queues.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneCallQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.call_queues.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.call_queues.post>[0]
        options?: Parameters<typeof client.phone.call_queues.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.call_queues.post>[0]
            options?: Parameters<typeof client.phone.call_queues.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.call_queues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneCallQueuesCallQueueIdKey(
  params: Parameters<typeof client.phone.call_queues>[0],
) {
  return ['phone', '/phone/call_queues/{callQueueId}', params] as const
}

export function useGetPhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallQueuesCallQueueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_queues(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallQueuesCallQueueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_queues(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneCallQueuesCallQueueIdKey() {
  return ['phone', '/phone/call_queues/{callQueueId}', 'DELETE'] as const
}

export function useDeletePhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneCallQueuesCallQueueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.call_queues(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneCallQueuesCallQueueIdKey() {
  return ['phone', '/phone/call_queues/{callQueueId}', 'PATCH'] as const
}

export function usePatchPhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneCallQueuesCallQueueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.call_queues(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPhoneCallQueuesCallQueueIdManagerKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/manager', 'PUT'] as const
}

export function usePutPhoneCallQueuesCallQueueIdManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPhoneCallQueuesCallQueueIdManagerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .manager.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneCallQueuesCallQueueIdMembersKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members', 'POST'] as const
}

export function usePostPhoneCallQueuesCallQueueIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneCallQueuesCallQueueIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneCallQueuesCallQueueIdMembersKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members', 'DELETE'] as const
}

export function useDeletePhoneCallQueuesCallQueueIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneCallQueuesCallQueueIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.phone.call_queues>['members']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .members.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneCallQueuesCallQueueIdMembersMemberIdKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members/{memberId}', 'DELETE'] as const
}

export function useDeletePhoneCallQueuesCallQueueIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  params2: Parameters<ReturnType<typeof client.phone.call_queues>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneCallQueuesCallQueueIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneCallQueuesCallQueueIdPhoneNumbersKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/phone_numbers', 'POST'] as const
}

export function usePostPhoneCallQueuesCallQueueIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneCallQueuesCallQueueIdPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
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
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .phone_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneCallQueuesCallQueueIdPhoneNumbersKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/phone_numbers', 'DELETE'] as const
}

export function useDeletePhoneCallQueuesCallQueueIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneCallQueuesCallQueueIdPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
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
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .phone_numbers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdKey() {
  return [
    'phone',
    '/phone/call_queues/{callQueueId}/phone_numbers/{phoneNumberId}',
    'DELETE',
  ] as const
}

export function useDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  params2: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .call_queues(params)
          .phone_numbers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneCallQueuesCallQueueIdRecordingsKey(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_queues/{callQueueId}/recordings', params, keyArgs] as const
}

export function useGetPhoneCallQueuesCallQueueIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallQueuesCallQueueIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_queues(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCallQueuesCallQueueIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCallQueuesCallQueueIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.call_queues(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneCallingPlansKey() {
  return ['phone', '/phone/calling_plans'] as const
}

export function useGetPhoneCallingPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.calling_plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.calling_plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.calling_plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPhoneCallingPlansKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.calling_plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.calling_plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCallingPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.calling_plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.calling_plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.calling_plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPhoneCallingPlansKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.calling_plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.calling_plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneCommonAreaPhonesKey(
  options?: Parameters<typeof client.phone.common_area_phones.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/common_area_phones', keyArgs] as const
}

export function useGetPhoneCommonAreaPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.common_area_phones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCommonAreaPhonesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.common_area_phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCommonAreaPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.common_area_phones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCommonAreaPhonesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.common_area_phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneCommonAreaPhonesKey() {
  return ['phone', '/phone/common_area_phones', 'POST'] as const
}

export function usePostPhoneCommonAreaPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.common_area_phones.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.common_area_phones.post>[0]
      options?: Parameters<typeof client.phone.common_area_phones.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneCommonAreaPhonesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone.common_area_phones.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.common_area_phones.post>[0]
        options?: Parameters<typeof client.phone.common_area_phones.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.common_area_phones.post>[0]
            options?: Parameters<typeof client.phone.common_area_phones.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.common_area_phones.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneCommonAreaPhonesCommonAreaPhoneIdKey(
  params: Parameters<typeof client.phone.common_area_phones>[0],
) {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', params] as const
}

export function useGetPhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.common_area_phones>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCommonAreaPhonesCommonAreaPhoneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.common_area_phones(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.common_area_phones>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneCommonAreaPhonesCommonAreaPhoneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.common_area_phones(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdKey() {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', 'DELETE'] as const
}

export function useDeletePhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.common_area_phones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .common_area_phones(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdKey() {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', 'PATCH'] as const
}

export function usePatchPhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.common_area_phones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .common_area_phones(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPhoneCompanyNumberKey() {
  return ['phone', '/phone/company_number', 'PUT'] as const
}

export function usePutPhoneCompanyNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.company_number.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.company_number.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.company_number.put>[0]
      options?: Parameters<typeof client.phone.company_number.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPhoneCompanyNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.company_number.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.company_number.put>[0]
        options?: Parameters<typeof client.phone.company_number.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.company_number.put>[0]
            options?: Parameters<typeof client.phone.company_number.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.company_number.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneDevicesKey(options: Parameters<typeof client.phone.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/devices', keyArgs] as const
}

export function useGetPhoneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.phone.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.phone.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneDevicesKey() {
  return ['phone', '/phone/devices', 'POST'] as const
}

export function usePostPhoneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.devices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.devices.post>[0]
      options?: Parameters<typeof client.phone.devices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.devices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.devices.post>[0]
        options?: Parameters<typeof client.phone.devices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.devices.post>[0]
            options?: Parameters<typeof client.phone.devices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneDevicesDeviceIdKey(params: Parameters<typeof client.phone.devices>[0]) {
  return ['phone', '/phone/devices/{deviceId}', params] as const
}

export function useGetPhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneDevicesDeviceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneDevicesDeviceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneDevicesDeviceIdKey() {
  return ['phone', '/phone/devices/{deviceId}', 'DELETE'] as const
}

export function useDeletePhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.devices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneDevicesDeviceIdKey() {
  return ['phone', '/phone/devices/{deviceId}', 'PATCH'] as const
}

export function usePatchPhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.devices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.devices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.devices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.devices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneMetricsCallLogsKey(
  options?: Parameters<typeof client.phone.metrics.call_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/metrics/call_logs', keyArgs] as const
}

export function useGetPhoneMetricsCallLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.metrics.call_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneMetricsCallLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.metrics.call_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneMetricsCallLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.metrics.call_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneMetricsCallLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.metrics.call_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneMetricsCallLogsCallIdQosKey(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
) {
  return ['phone', '/phone/metrics/call_logs/{callId}/qos', params] as const
}

export function useGetPhoneMetricsCallLogsCallIdQos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneMetricsCallLogsCallIdQosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.metrics.call_logs(params).qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneMetricsCallLogsCallIdQos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneMetricsCallLogsCallIdQosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.metrics.call_logs(params).qos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneMetricsCallLogsCallIdKey(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
) {
  return ['phone', '/phone/metrics/call_logs/{call_id}', params] as const
}

export function useGetPhoneMetricsCallLogsCallId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneMetricsCallLogsCallIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.metrics.call_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneMetricsCallLogsCallId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneMetricsCallLogsCallIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.metrics.call_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersKey(options?: Parameters<typeof client.phone.numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/numbers', keyArgs] as const
}

export function useGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersNumberIdKey(params: Parameters<typeof client.phone.numbers>[0]) {
  return ['phone', '/phone/numbers/{numberId}', params] as const
}

export function useGetPhoneNumbersNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPhoneNumbersNumberIdKey() {
  return ['phone', '/phone/numbers/{numberId}', 'PATCH'] as const
}

export function usePatchPhoneNumbersNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumbersNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.numbers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneRecordingsKey(
  options?: Parameters<typeof client.phone.recordings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/recordings', keyArgs] as const
}

export function useGetPhoneRecordings<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.recordings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.recordings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneRecordingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneRecordings<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.recordings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.recordings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneRecordingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneReportsOperationlogsKey(
  options?: Parameters<typeof client.phone.reports.operationlogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/reports/operationlogs', keyArgs] as const
}

export function useGetPhoneReportsOperationlogs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.reports.operationlogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneReportsOperationlogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.reports.operationlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneReportsOperationlogs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.reports.operationlogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneReportsOperationlogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.reports.operationlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneSettingTemplatesKey(
  options?: Parameters<typeof client.phone.setting_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/setting_templates', keyArgs] as const
}

export function useGetPhoneSettingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.setting_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSettingTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.setting_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSettingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.setting_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSettingTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.setting_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneSettingTemplatesKey() {
  return ['phone', '/phone/setting_templates', 'POST'] as const
}

export function usePostPhoneSettingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.setting_templates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.setting_templates.post>[0]
      options?: Parameters<typeof client.phone.setting_templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneSettingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone.setting_templates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.setting_templates.post>[0]
        options?: Parameters<typeof client.phone.setting_templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.setting_templates.post>[0]
            options?: Parameters<typeof client.phone.setting_templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.setting_templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneSettingTemplatesTemplateIdKey(
  params: Parameters<typeof client.phone.setting_templates>[0],
  options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/setting_templates/{templateId}', params, keyArgs] as const
}

export function useGetPhoneSettingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.setting_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSettingTemplatesTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.setting_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSettingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.setting_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSettingTemplatesTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.setting_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPhoneSettingTemplatesTemplateIdKey() {
  return ['phone', '/phone/setting_templates/{templateId}', 'PATCH'] as const
}

export function usePatchPhoneSettingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.setting_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneSettingTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .setting_templates(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneSharedLineGroupsKey(
  options?: Parameters<typeof client.phone.shared_line_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/shared_line_groups', keyArgs] as const
}

export function useGetPhoneSharedLineGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.shared_line_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSharedLineGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.shared_line_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSharedLineGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.shared_line_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSharedLineGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.shared_line_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneSharedLineGroupsKey() {
  return ['phone', '/phone/shared_line_groups', 'POST'] as const
}

export function usePostPhoneSharedLineGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.shared_line_groups.post>[0]
      options?: Parameters<typeof client.phone.shared_line_groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneSharedLineGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.shared_line_groups.post>[0]
        options?: Parameters<typeof client.phone.shared_line_groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.shared_line_groups.post>[0]
            options?: Parameters<typeof client.phone.shared_line_groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.shared_line_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneSharedLineGroupsSharedLineGroupIdKey(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
) {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', params] as const
}

export function useGetPhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSharedLineGroupsSharedLineGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.shared_line_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSharedLineGroupsSharedLineGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.shared_line_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', 'DELETE'] as const
}

export function useDeletePhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneSharedLineGroupsSharedLineGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneSharedLineGroupsSharedLineGroupIdKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', 'PATCH'] as const
}

export function usePatchPhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneSharedLineGroupsSharedLineGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneSharedLineGroupsSharedLineGroupIdMembersKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}/members', 'POST'] as const
}

export function usePostPhoneSharedLineGroupsSharedLineGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneSharedLineGroupsSharedLineGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['members']['post']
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
              ReturnType<typeof client.phone.shared_line_groups>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}/members', 'DELETE'] as const
}

export function useDeletePhoneSharedLineGroupsSharedLineGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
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
              ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .members.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdKey() {
  return [
    'phone',
    '/phone/shared_line_groups/{sharedLineGroupId}/members/{memberId}',
    'DELETE',
  ] as const
}

export function useDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  params2: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}/phone_numbers', 'POST'] as const
}

export function usePostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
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
              ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .phone_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdKey() {
  return [
    'phone',
    '/phone/shared_line_groups/{sharedLineGroupId}/phone_numbers/{phoneNumberId}',
    'DELETE',
  ] as const
}

export function useDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  params2: Parameters<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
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
                ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .shared_line_groups(params)
          .phone_numbers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneSipTrunkTrunksKey(
  options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/sip_trunk/trunks', keyArgs] as const
}

export function useGetPhoneSipTrunkTrunks<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSipTrunkTrunksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.sip_trunk.trunks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSipTrunkTrunks<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSipTrunkTrunksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.sip_trunk.trunks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneSitesKey(options?: Parameters<typeof client.phone.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/sites', keyArgs] as const
}

export function useGetPhoneSites<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSitesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSites<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSitesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneSitesKey() {
  return ['phone', '/phone/sites', 'POST'] as const
}

export function usePostPhoneSites<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.sites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.sites.post>[0]
      options?: Parameters<typeof client.phone.sites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.sites.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.sites.post>[0]
        options?: Parameters<typeof client.phone.sites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.sites.post>[0]
            options?: Parameters<typeof client.phone.sites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.sites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneSitesSiteIdKey(params: Parameters<typeof client.phone.sites>[0]) {
  return ['phone', '/phone/sites/{siteId}', params] as const
}

export function useGetPhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSitesSiteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneSitesSiteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneSitesSiteIdKey() {
  return ['phone', '/phone/sites/{siteId}', 'DELETE'] as const
}

export function useDeletePhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.sites>['delete']>[0]
        options: Parameters<ReturnType<typeof client.phone.sites>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneSitesSiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.sites>['delete']>[0]
        options: Parameters<ReturnType<typeof client.phone.sites>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.sites>['delete']>[0]
            options: Parameters<ReturnType<typeof client.phone.sites>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.sites(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneSitesSiteIdKey() {
  return ['phone', '/phone/sites/{siteId}', 'PATCH'] as const
}

export function usePatchPhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.sites>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.sites>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneSitesSiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.sites>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.sites>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.sites>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.sites>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.sites(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneUsersKey(options?: Parameters<typeof client.phone.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users', keyArgs] as const
}

export function useGetPhoneUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneUsersUserIdKey(params: Parameters<typeof client.phone.users>[0]) {
  return ['phone', '/phone/users/{userId}', params] as const
}

export function useGetPhoneUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPhoneUsersUserIdKey() {
  return ['phone', '/phone/users/{userId}', 'PATCH'] as const
}

export function usePatchPhoneUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneUsersUserIdCallLogsKey(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/call_logs', params, keyArgs] as const
}

export function useGetPhoneUsersUserIdCallLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdCallLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).call_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneUsersUserIdCallLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdCallLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).call_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneUsersUserIdCallLogsCallLogIdKey() {
  return ['phone', '/phone/users/{userId}/call_logs/{callLogId}', 'DELETE'] as const
}

export function useDeletePhoneUsersUserIdCallLogsCallLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['call_logs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneUsersUserIdCallLogsCallLogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .call_logs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneUsersUserIdCallingPlansKey() {
  return ['phone', '/phone/users/{userId}/calling_plans', 'POST'] as const
}

export function usePostPhoneUsersUserIdCallingPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneUsersUserIdCallingPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .calling_plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneUsersUserIdCallingPlansTypeKey() {
  return ['phone', '/phone/users/{userId}/calling_plans/{type}', 'DELETE'] as const
}

export function useDeletePhoneUsersUserIdCallingPlansType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['calling_plans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneUsersUserIdCallingPlansTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .calling_plans(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneUsersUserIdPhoneNumbersKey() {
  return ['phone', '/phone/users/{userId}/phone_numbers', 'POST'] as const
}

export function usePostPhoneUsersUserIdPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneUsersUserIdPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .phone_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdKey() {
  return ['phone', '/phone/users/{userId}/phone_numbers/{phoneNumberId}', 'DELETE'] as const
}

export function useDeletePhoneUsersUserIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .phone_numbers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneUsersUserIdRecordingsKey(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/recordings', params, keyArgs] as const
}

export function useGetPhoneUsersUserIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneUsersUserIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneUsersUserIdSettingsKey(
  params: Parameters<typeof client.phone.users>[0],
) {
  return ['phone', '/phone/users/{userId}/settings', params] as const
}

export function useGetPhoneUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.users>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone.users>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneUsersUserIdSettingsSettingTypeKey() {
  return ['phone', '/phone/users/{userId}/settings/{settingType}', 'POST'] as const
}

export function usePostPhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneUsersUserIdSettingsSettingTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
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
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .settings(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneUsersUserIdSettingsSettingTypeKey() {
  return ['phone', '/phone/users/{userId}/settings/{settingType}', 'DELETE'] as const
}

export function useDeletePhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneUsersUserIdSettingsSettingTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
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
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .settings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneUsersUserIdSettingsSettingTypeKey() {
  return ['phone', '/phone/users/{userId}/settings/{settingType}', 'PATCH'] as const
}

export function usePatchPhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneUsersUserIdSettingsSettingTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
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
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.phone
          .users(params)
          .settings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneUsersUserIdVoiceMailsKey(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/voice_mails', params, keyArgs] as const
}

export function useGetPhoneUsersUserIdVoiceMails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdVoiceMailsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).voice_mails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneUsersUserIdVoiceMails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneUsersUserIdVoiceMailsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone.users(params).voice_mails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneVoiceMailsVoicemailIdKey() {
  return ['phone', '/phone/voice_mails/{voicemailId}', 'DELETE'] as const
}

export function useDeletePhoneVoiceMailsVoicemailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.voice_mails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneVoiceMailsVoicemailIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.voice_mails(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportActivitiesKey(
  options?: Parameters<typeof client.report.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/activities', keyArgs] as const
}

export function useGetReportActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.report.activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.report.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.report.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.report.activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.report.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.report.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportCloudRecordingKey(
  options: Parameters<typeof client.report.cloud_recording.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/cloud_recording', keyArgs] as const
}

export function useGetReportCloudRecording<
  TError = Exclude<Awaited<ReturnType<typeof client.report.cloud_recording.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.cloud_recording.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.cloud_recording.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportCloudRecordingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.cloud_recording.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportCloudRecording<
  TError = Exclude<Awaited<ReturnType<typeof client.report.cloud_recording.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.cloud_recording.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.cloud_recording.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportCloudRecordingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.cloud_recording.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportDailyKey(options?: Parameters<typeof client.report.daily.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/daily', keyArgs] as const
}

export function useGetReportDaily<
  TError = Exclude<Awaited<ReturnType<typeof client.report.daily.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.report.daily.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportDailyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.daily.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportDaily<
  TError = Exclude<Awaited<ReturnType<typeof client.report.daily.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.report.daily.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportDailyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.daily.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportMeetingsMeetingIdKey(
  params: Parameters<typeof client.report.meetings>[0],
) {
  return ['report', '/report/meetings/{meetingId}', params] as const
}

export function useGetReportMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportMeetingsMeetingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportMeetingsMeetingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportMeetingsMeetingIdParticipantsKey(
  params: Parameters<typeof client.report.meetings>[0],
  options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/meetings/{meetingId}/participants', params, keyArgs] as const
}

export function useGetReportMeetingsMeetingIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportMeetingsMeetingIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.meetings(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportMeetingsMeetingIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportMeetingsMeetingIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.meetings(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportMeetingsMeetingIdPollsKey(
  params: Parameters<typeof client.report.meetings>[0],
) {
  return ['report', '/report/meetings/{meetingId}/polls', params] as const
}

export function useGetReportMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.meetings>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportMeetingsMeetingIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.meetings(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.meetings>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportMeetingsMeetingIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.meetings(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportOperationlogsKey(
  options: Parameters<typeof client.report.operationlogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/operationlogs', keyArgs] as const
}

export function useGetReportOperationlogs<
  TError = Exclude<Awaited<ReturnType<typeof client.report.operationlogs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.operationlogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.operationlogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportOperationlogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.report.operationlogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.operationlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportOperationlogs<
  TError = Exclude<Awaited<ReturnType<typeof client.report.operationlogs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.operationlogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.operationlogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportOperationlogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.report.operationlogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.operationlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportTelephoneKey(
  options: Parameters<typeof client.report.telephone.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/telephone', keyArgs] as const
}

export function useGetReportTelephone<
  TError = Exclude<Awaited<ReturnType<typeof client.report.telephone.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.telephone.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportTelephoneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.telephone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportTelephone<
  TError = Exclude<Awaited<ReturnType<typeof client.report.telephone.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.telephone.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportTelephoneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.telephone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportUsersKey(options: Parameters<typeof client.report.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/users', keyArgs] as const
}

export function useGetReportUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.report.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.report.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.report.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportUsersUserIdMeetingsKey(
  params: Parameters<typeof client.report.users>[0],
  options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/users/{userId}/meetings', params, keyArgs] as const
}

export function useGetReportUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportUsersUserIdMeetingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.users(params).meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportUsersUserIdMeetingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.users(params).meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportWebinarsWebinarIdKey(
  params: Parameters<typeof client.report.webinars>[0],
) {
  return ['report', '/report/webinars/{webinarId}', params] as const
}

export function useGetReportWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportWebinarsWebinarIdParticipantsKey(
  params: Parameters<typeof client.report.webinars>[0],
  options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/webinars/{webinarId}/participants', params, keyArgs] as const
}

export function useGetReportWebinarsWebinarIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportWebinarsWebinarIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportWebinarsWebinarIdPollsKey(
  params: Parameters<typeof client.report.webinars>[0],
) {
  return ['report', '/report/webinars/{webinarId}/polls', params] as const
}

export function useGetReportWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportWebinarsWebinarIdQaKey(
  params: Parameters<typeof client.report.webinars>[0],
) {
  return ['report', '/report/webinars/{webinarId}/qa', params] as const
}

export function useGetReportWebinarsWebinarIdQa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['qa']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdQaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).qa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportWebinarsWebinarIdQa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.webinars>['qa']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportWebinarsWebinarIdQaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.webinars(params).qa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRolesKey() {
  return ['roles', '/roles'] as const
}

export function useGetRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRolesKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roles.post>[0]
        options?: Parameters<typeof client.roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRolesRoleIdKey(params: Parameters<typeof client.roles>[0]) {
  return ['roles', '/roles/{roleId}', params] as const
}

export function useGetRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRolesRoleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRolesRoleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRolesRoleIdKey() {
  return ['roles', '/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRolesRoleIdKey() {
  return ['roles', '/roles/{roleId}', 'PATCH'] as const
}

export function usePatchRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRolesRoleIdMembersKey(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{roleId}/members', params, keyArgs] as const
}

export function useGetRolesRoleIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRolesRoleIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRolesRoleIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRolesRoleIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRolesRoleIdMembersKey() {
  return ['roles', '/roles/{roleId}/members', 'POST'] as const
}

export function usePostRolesRoleIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.roles>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRolesRoleIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.roles>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.roles>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRolesRoleIdMembersMemberIdKey() {
  return ['roles', '/roles/{roleId}/members/{memberId}', 'DELETE'] as const
}

export function useDeleteRolesRoleIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRolesRoleIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.roles>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .roles(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsKey(options?: Parameters<typeof client.rooms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms', keyArgs] as const
}

export function useGetRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRoomsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRoomsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoomsKey() {
  return ['rooms', '/rooms', 'POST'] as const
}

export function usePostRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.post>[0]
      options?: Parameters<typeof client.rooms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.post>[0]
        options?: Parameters<typeof client.rooms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.post>[0]
            options?: Parameters<typeof client.rooms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsAccountProfileKey() {
  return ['rooms', '/rooms/account_profile'] as const
}

export function useGetRoomsAccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.account_profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.account_profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsAccountProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.account_profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsAccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.account_profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.account_profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsAccountProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.account_profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsAccountProfileKey() {
  return ['rooms', '/rooms/account_profile', 'PATCH'] as const
}

export function usePatchRoomsAccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rooms.account_profile.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.account_profile.patch>[0]
      options?: Parameters<typeof client.rooms.account_profile.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsAccountProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rooms.account_profile.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.account_profile.patch>[0]
        options?: Parameters<typeof client.rooms.account_profile.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.account_profile.patch>[0]
            options?: Parameters<typeof client.rooms.account_profile.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.account_profile.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsAccountSettingsKey(
  options: Parameters<typeof client.rooms.account_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/account_settings', keyArgs] as const
}

export function useGetRoomsAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.account_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.rooms.account_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsAccountSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.account_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.account_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.rooms.account_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsAccountSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.account_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsAccountSettingsKey() {
  return ['rooms', '/rooms/account_settings', 'PATCH'] as const
}

export function usePatchRoomsAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rooms.account_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.account_settings.patch>[0]
      options: Parameters<typeof client.rooms.account_settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsAccountSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rooms.account_settings.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.account_settings.patch>[0]
        options: Parameters<typeof client.rooms.account_settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.account_settings.patch>[0]
            options: Parameters<typeof client.rooms.account_settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.account_settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsDigitalSignageKey(
  options?: Parameters<typeof client.rooms.digital_signage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/digital_signage', keyArgs] as const
}

export function useGetRoomsDigitalSignage<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.digital_signage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsDigitalSignageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.digital_signage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsDigitalSignage<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.digital_signage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsDigitalSignageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.digital_signage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsEventsKey() {
  return ['rooms', '/rooms/events', 'PATCH'] as const
}

export function usePatchRoomsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.events.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.events.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.events.patch>[0]
      options?: Parameters<typeof client.rooms.events.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rooms.events.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.events.patch>[0]
        options?: Parameters<typeof client.rooms.events.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.events.patch>[0]
            options?: Parameters<typeof client.rooms.events.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.events.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsLocationsKey(
  options?: Parameters<typeof client.rooms.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/locations', keyArgs] as const
}

export function useGetRoomsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoomsLocationsKey() {
  return ['rooms', '/rooms/locations', 'POST'] as const
}

export function usePostRoomsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.locations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.locations.post>[0]
      options?: Parameters<typeof client.rooms.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoomsLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rooms.locations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.locations.post>[0]
        options?: Parameters<typeof client.rooms.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.locations.post>[0]
            options?: Parameters<typeof client.rooms.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsLocationsStructureKey() {
  return ['rooms', '/rooms/locations/structure'] as const
}

export function useGetRoomsLocationsStructure<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.structure.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.locations.structure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsStructureKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations.structure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsLocationsStructure<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.structure.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.locations.structure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsStructureKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations.structure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsLocationsStructureKey() {
  return ['rooms', '/rooms/locations/structure', 'PATCH'] as const
}

export function usePatchRoomsLocationsStructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.locations.structure.patch>[0]
      options?: Parameters<typeof client.rooms.locations.structure.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsLocationsStructureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.locations.structure.patch>[0]
        options?: Parameters<typeof client.rooms.locations.structure.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.locations.structure.patch>[0]
            options?: Parameters<typeof client.rooms.locations.structure.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.locations.structure.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsLocationsLocationIdKey(
  params: Parameters<typeof client.rooms.locations>[0],
) {
  return ['rooms', '/rooms/locations/{locationId}', params] as const
}

export function useGetRoomsLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsLocationsLocationIdKey() {
  return ['rooms', '/rooms/locations/{locationId}', 'PATCH'] as const
}

export function usePatchRoomsLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsLocationsLocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.locations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRoomsLocationsLocationIdLocationKey() {
  return ['rooms', '/rooms/locations/{locationId}/location', 'PUT'] as const
}

export function usePutRoomsLocationsLocationIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[0]
        options?: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRoomsLocationsLocationIdLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[0]
        options?: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[0]
            options?: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms
          .locations(params)
          .location.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsLocationsLocationIdSettingsKey(
  params: Parameters<typeof client.rooms.locations>[0],
  options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/locations/{locationId}/settings', params, keyArgs] as const
}

export function useGetRoomsLocationsLocationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsLocationIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsLocationsLocationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsLocationsLocationIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.locations(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsLocationsLocationIdSettingsKey() {
  return ['rooms', '/rooms/locations/{locationId}/settings', 'PATCH'] as const
}

export function usePatchRoomsLocationsLocationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[0]
        options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsLocationsLocationIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[0]
        options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[0]
            options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms
          .locations(params)
          .settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRoomsIdEventsKey() {
  return ['rooms', '/rooms/{id}/events', 'PATCH'] as const
}

export function usePatchRoomsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms(params).events.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsRoomIdKey(params: Parameters<typeof client.rooms>[0]) {
  return ['rooms', '/rooms/{roomId}', params] as const
}

export function useGetRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRoomsRoomIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRoomsRoomIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRoomsRoomIdKey() {
  return ['rooms', '/rooms/{roomId}', 'DELETE'] as const
}

export function useDeleteRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRoomsRoomIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRoomsRoomIdKey() {
  return ['rooms', '/rooms/{roomId}', 'PATCH'] as const
}

export function usePatchRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsRoomIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsRoomIdDevicesKey(params: Parameters<typeof client.rooms>[0]) {
  return ['rooms', '/rooms/{roomId}/devices', params] as const
}

export function useGetRoomsRoomIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsRoomIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRoomsRoomIdDevicesDeviceIdAppVersionKey() {
  return ['rooms', '/rooms/{roomId}/devices/{deviceId}/app_version', 'PUT'] as const
}

export function usePutRoomsRoomIdDevicesDeviceIdAppVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  params2: Parameters<ReturnType<typeof client.rooms>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRoomsRoomIdDevicesDeviceIdAppVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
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
              ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .rooms(params)
          .devices(params2)
          .app_version.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRoomsRoomIdLocationKey() {
  return ['rooms', '/rooms/{roomId}/location', 'PUT'] as const
}

export function usePutRoomsRoomIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['location']['put']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['location']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRoomsRoomIdLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['location']['put']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['location']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms>['location']['put']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['location']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms(params).location.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsRoomIdSettingsKey(
  params: Parameters<typeof client.rooms>[0],
  options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{roomId}/settings', params, keyArgs] as const
}

export function useGetRoomsRoomIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsRoomIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoomsRoomIdSettingsKey() {
  return ['rooms', '/rooms/{roomId}/settings', 'PATCH'] as const
}

export function usePatchRoomsRoomIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoomsRoomIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms(params).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipPhonesKey(options?: Parameters<typeof client.sip_phones.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip_phones', '/sip_phones', keyArgs] as const
}

export function useGetSipPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sip_phones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipPhonesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sip_phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sip_phones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipPhonesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sip_phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSipPhonesKey() {
  return ['sip_phones', '/sip_phones', 'POST'] as const
}

export function usePostSipPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sip_phones.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sip_phones.post>[0]
      options?: Parameters<typeof client.sip_phones.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSipPhonesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sip_phones.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sip_phones.post>[0]
        options?: Parameters<typeof client.sip_phones.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sip_phones.post>[0]
            options?: Parameters<typeof client.sip_phones.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sip_phones.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSipPhonesPhoneIdKey() {
  return ['sip_phones', '/sip_phones/{phoneId}', 'DELETE'] as const
}

export function useDeleteSipPhonesPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sip_phones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSipPhonesPhoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sip_phones(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSipPhonesPhoneIdKey() {
  return ['sip_phones', '/sip_phones/{phoneId}', 'PATCH'] as const
}

export function usePatchSipPhonesPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sip_phones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sip_phones>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sip_phones>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSipPhonesPhoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sip_phones>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sip_phones>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sip_phones>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sip_phones>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sip_phones(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipTrunkNumbersKey() {
  return ['sip_trunk', '/sip_trunk/numbers'] as const
}

export function useGetSipTrunkNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sip_trunk.numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSipTrunkNumbersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sip_trunk.numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipTrunkNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sip_trunk.numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSipTrunkNumbersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sip_trunk.numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrackingFieldsKey() {
  return ['tracking_fields', '/tracking_fields'] as const
}

export function useGetTrackingFields<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTrackingFieldsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingFields<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTrackingFieldsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTrackingFieldsKey() {
  return ['tracking_fields', '/tracking_fields', 'POST'] as const
}

export function usePostTrackingFields<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_fields.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tracking_fields.post>[0]
      options?: Parameters<typeof client.tracking_fields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tracking_fields.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tracking_fields.post>[0]
        options?: Parameters<typeof client.tracking_fields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tracking_fields.post>[0]
            options?: Parameters<typeof client.tracking_fields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_fields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingFieldsFieldIdKey(
  params: Parameters<typeof client.tracking_fields>[0],
) {
  return ['tracking_fields', '/tracking_fields/{fieldId}', params] as const
}

export function useGetTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking_fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tracking_fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingFieldsFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking_fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tracking_fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingFieldsFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTrackingFieldsFieldIdKey() {
  return ['tracking_fields', '/tracking_fields/{fieldId}', 'DELETE'] as const
}

export function useDeleteTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTrackingFieldsFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_fields(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTrackingFieldsFieldIdKey() {
  return ['tracking_fields', '/tracking_fields/{fieldId}', 'PATCH'] as const
}

export function usePatchTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTrackingFieldsFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_fields(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTspKey() {
  return ['tsp', '/tsp'] as const
}

export function useGetTsp<
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tsp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTspKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.tsp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTsp<
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tsp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTspKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tsp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTspKey() {
  return ['tsp', '/tsp', 'PATCH'] as const
}

export function usePatchTsp<
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tsp.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tsp.patch>[0]
      options?: Parameters<typeof client.tsp.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTspKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tsp.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tsp.patch>[0]
        options?: Parameters<typeof client.tsp.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tsp.patch>[0]
            options?: Parameters<typeof client.tsp.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.tsp.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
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
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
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
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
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

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersEmailKey(options: Parameters<typeof client.users.email.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/email', keyArgs] as const
}

export function useGetUsersEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.users.email.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.users.email.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeZakKey() {
  return ['users', '/users/me/zak'] as const
}

export function useGetUsersMeZak<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.zak.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.zak.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeZakKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.zak.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeZak<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.zak.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.zak.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeZakKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.zak.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersVanityNameKey(
  options: Parameters<typeof client.users.vanity_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/vanity_name', keyArgs] as const
}

export function useGetUsersVanityName<
  TError = Exclude<Awaited<ReturnType<typeof client.users.vanity_name.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.vanity_name.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.vanity_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersVanityNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.vanity_name.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.vanity_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersVanityName<
  TError = Exclude<Awaited<ReturnType<typeof client.users.vanity_name.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.vanity_name.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.users.vanity_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersVanityNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.vanity_name.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.vanity_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}', params, keyArgs] as const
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
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdKey(params, clientOptions)
        : customKey
      : null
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
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdKey(params, clientOptions)
        : customKey
      : null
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

export function getDeleteUsersUserIdKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdKey() {
  return ['users', '/users/{userId}', 'PATCH'] as const
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdAssistantsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/assistants', params] as const
}

export function useGetUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['assistants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdAssistantsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).assistants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['assistants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdAssistantsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).assistants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdAssistantsKey() {
  return ['users', '/users/{userId}/assistants', 'POST'] as const
}

export function usePostUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['assistants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['assistants']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdAssistantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['assistants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['assistants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['assistants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['assistants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).assistants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdAssistantsKey() {
  return ['users', '/users/{userId}/assistants', 'DELETE'] as const
}

export function useDeleteUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdAssistantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).assistants.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdAssistantsAssistantIdKey() {
  return ['users', '/users/{userId}/assistants/{assistantId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdAssistantsAssistantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['assistants']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdAssistantsAssistantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.users>['assistants']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['assistants']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .assistants(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdEmailKey() {
  return ['users', '/users/{userId}/email', 'PUT'] as const
}

export function usePutUsersUserIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['email']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).email.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdMeetingTemplatesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/meeting_templates', params] as const
}

export function useGetUsersUserIdMeetingTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['meeting_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMeetingTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).meeting_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdMeetingTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['meeting_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMeetingTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).meeting_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdMeetingsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/meetings', params, keyArgs] as const
}

export function useGetUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMeetingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMeetingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdMeetingsKey() {
  return ['users', '/users/{userId}/meetings', 'POST'] as const
}

export function usePostUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['meetings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['meetings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdMeetingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['meetings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['meetings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['meetings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['meetings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).meetings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdPacKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/pac', params] as const
}

export function useGetUsersUserIdPac<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['pac']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdPacKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).pac.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdPac<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['pac']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdPacKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).pac.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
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

export function getGetUsersUserIdPermissionsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/permissions', params] as const
}

export function useGetUsersUserIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdPictureKey() {
  return ['users', '/users/{userId}/picture', 'POST'] as const
}

export function usePostUsersUserIdPicture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['picture']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['picture']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdPictureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['picture']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['picture']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['picture']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['picture']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).picture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdPresenceStatusKey() {
  return ['users', '/users/{userId}/presence_status', 'PUT'] as const
}

export function usePutUsersUserIdPresenceStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdPresenceStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .presence_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdRecordingsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/recordings', params, keyArgs] as const
}

export function useGetUsersUserIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdRecordingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdSchedulersKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/schedulers', params] as const
}

export function useGetUsersUserIdSchedulers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['schedulers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSchedulersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).schedulers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdSchedulers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['schedulers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSchedulersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).schedulers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdSchedulersKey() {
  return ['users', '/users/{userId}/schedulers', 'DELETE'] as const
}

export function useDeleteUsersUserIdSchedulers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdSchedulersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).schedulers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdSchedulersSchedulerIdKey() {
  return ['users', '/users/{userId}/schedulers/{schedulerId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdSchedulersSchedulerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['schedulers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdSchedulersSchedulerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .schedulers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdSettingsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/settings', params, keyArgs] as const
}

export function useGetUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUsersUserIdSettingsKey() {
  return ['users', '/users/{userId}/settings', 'PATCH'] as const
}

export function usePatchUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdSettingsVirtualBackgroundsKey() {
  return ['users', '/users/{userId}/settings/virtual_backgrounds', 'POST'] as const
}

export function usePostUsersUserIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdSettingsVirtualBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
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
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .settings.virtual_backgrounds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdSettingsVirtualBackgroundsKey() {
  return ['users', '/users/{userId}/settings/virtual_backgrounds', 'DELETE'] as const
}

export function useDeleteUsersUserIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdSettingsVirtualBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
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
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .settings.virtual_backgrounds.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdStatusKey() {
  return ['users', '/users/{userId}/status', 'PUT'] as const
}

export function usePutUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdTokenKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/token', params, keyArgs] as const
}

export function useGetUsersUserIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).token.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).token.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdTokenKey() {
  return ['users', '/users/{userId}/token', 'DELETE'] as const
}

export function useDeleteUsersUserIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['token']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['token']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['token']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['token']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['token']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['token']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).token.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdTspKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/tsp', params] as const
}

export function useGetUsersUserIdTsp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['tsp']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTspKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).tsp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdTsp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['tsp']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTspKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).tsp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdTspKey() {
  return ['users', '/users/{userId}/tsp', 'POST'] as const
}

export function usePostUsersUserIdTsp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tsp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tsp']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdTspKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tsp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tsp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['tsp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tsp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).tsp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdTspSettingsKey() {
  return ['users', '/users/{userId}/tsp/settings', 'PATCH'] as const
}

export function usePatchUsersUserIdTspSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdTspSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).tsp.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdTspTspIdKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
) {
  return ['users', '/users/{userId}/tsp/{tspId}', params, params2] as const
}

export function useGetUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTspTspIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).tsp(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTspTspIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).tsp(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdTspTspIdKey() {
  return ['users', '/users/{userId}/tsp/{tspId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdTspTspIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .tsp(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdTspTspIdKey() {
  return ['users', '/users/{userId}/tsp/{tspId}', 'PATCH'] as const
}

export function usePatchUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdTspTspIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).tsp(params2).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdWebinarTemplatesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/webinar_templates', params] as const
}

export function useGetUsersUserIdWebinarTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['webinar_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdWebinarTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).webinar_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdWebinarTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['webinar_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdWebinarTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).webinar_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdWebinarsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/webinars', params, keyArgs] as const
}

export function useGetUsersUserIdWebinars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdWebinarsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).webinars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdWebinars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdWebinarsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).webinars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdWebinarsKey() {
  return ['users', '/users/{userId}/webinars', 'POST'] as const
}

export function usePostUsersUserIdWebinars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['webinars']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['webinars']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdWebinarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['webinars']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['webinars']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['webinars']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['webinars']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).webinars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdKey(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webinars', '/webinars/{webinarId}', params, keyArgs] as const
}

export function useGetWebinarsWebinarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebinarsWebinarIdKey() {
  return ['webinars', '/webinars/{webinarId}', 'DELETE'] as const
}

export function useDeleteWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webinars>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebinarsWebinarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webinars>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webinars>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webinars(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWebinarsWebinarIdKey() {
  return ['webinars', '/webinars/{webinarId}', 'PATCH'] as const
}

export function usePatchWebinarsWebinarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWebinarsWebinarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webinars(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebinarsWebinarIdBatchRegistrantsKey() {
  return ['webinars', '/webinars/{webinarId}/batch_registrants', 'POST'] as const
}

export function usePostWebinarsWebinarIdBatchRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebinarsWebinarIdBatchRegistrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .batch_registrants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdPanelistsKey(params: Parameters<typeof client.webinars>[0]) {
  return ['webinars', '/webinars/{webinarId}/panelists', params] as const
}

export function useGetWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['panelists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdPanelistsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).panelists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['panelists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdPanelistsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).panelists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebinarsWebinarIdPanelistsKey() {
  return ['webinars', '/webinars/{webinarId}/panelists', 'POST'] as const
}

export function usePostWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebinarsWebinarIdPanelistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webinars(params).panelists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebinarsWebinarIdPanelistsKey() {
  return ['webinars', '/webinars/{webinarId}/panelists', 'DELETE'] as const
}

export function useDeleteWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebinarsWebinarIdPanelistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .panelists.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebinarsWebinarIdPanelistsPanelistIdKey() {
  return ['webinars', '/webinars/{webinarId}/panelists/{panelistId}', 'DELETE'] as const
}

export function useDeleteWebinarsWebinarIdPanelistsPanelistId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['panelists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebinarsWebinarIdPanelistsPanelistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']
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
              ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .panelists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdPollsKey(params: Parameters<typeof client.webinars>[0]) {
  return ['webinars', '/webinars/{webinarId}/polls', params] as const
}

export function useGetWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['polls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdPollsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).polls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebinarsWebinarIdPollsKey() {
  return ['webinars', '/webinars/{webinarId}/polls', 'POST'] as const
}

export function usePostWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebinarsWebinarIdPollsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webinars(params).polls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdPollsPollIdKey(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
) {
  return ['webinars', '/webinars/{webinarId}/polls/{pollId}', params, params2] as const
}

export function useGetWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdPollsPollIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).polls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdPollsPollIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).polls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebinarsWebinarIdPollsPollIdKey() {
  return ['webinars', '/webinars/{webinarId}/polls/{pollId}', 'PUT'] as const
}

export function usePutWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebinarsWebinarIdPollsPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .polls(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebinarsWebinarIdPollsPollIdKey() {
  return ['webinars', '/webinars/{webinarId}/polls/{pollId}', 'DELETE'] as const
}

export function useDeleteWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebinarsWebinarIdPollsPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .polls(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdRegistrantsKey(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webinars', '/webinars/{webinarId}/registrants', params, keyArgs] as const
}

export function useGetWebinarsWebinarIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdRegistrantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).registrants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdRegistrantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).registrants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebinarsWebinarIdRegistrantsKey() {
  return ['webinars', '/webinars/{webinarId}/registrants', 'POST'] as const
}

export function usePostWebinarsWebinarIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebinarsWebinarIdRegistrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .registrants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdRegistrantsQuestionsKey(
  params: Parameters<typeof client.webinars>[0],
) {
  return ['webinars', '/webinars/{webinarId}/registrants/questions', params] as const
}

export function useGetWebinarsWebinarIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdRegistrantsQuestionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .webinars(params)
          .registrants.questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdRegistrantsQuestionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .webinars(params)
          .registrants.questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchWebinarsWebinarIdRegistrantsQuestionsKey() {
  return ['webinars', '/webinars/{webinarId}/registrants/questions', 'PATCH'] as const
}

export function usePatchWebinarsWebinarIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.webinars>['registrants']['questions']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWebinarsWebinarIdRegistrantsQuestionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.webinars>['registrants']['questions']['patch']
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
              ReturnType<typeof client.webinars>['registrants']['questions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webinars>['registrants']['questions']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .registrants.questions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWebinarsWebinarIdRegistrantsStatusKey() {
  return ['webinars', '/webinars/{webinarId}/registrants/status', 'PUT'] as const
}

export function usePutWebinarsWebinarIdRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebinarsWebinarIdRegistrantsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.webinars>['registrants']['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .registrants.status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdRegistrantsRegistrantIdKey(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webinars',
    '/webinars/{webinarId}/registrants/{registrantId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWebinarsWebinarIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdRegistrantsRegistrantIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .webinars(params)
          .registrants(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdRegistrantsRegistrantIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .webinars(params)
          .registrants(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebinarsWebinarIdRegistrantsRegistrantIdKey() {
  return ['webinars', '/webinars/{webinarId}/registrants/{registrantId}', 'DELETE'] as const
}

export function useDeleteWebinarsWebinarIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebinarsWebinarIdRegistrantsRegistrantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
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
              ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .webinars(params)
          .registrants(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWebinarsWebinarIdStatusKey() {
  return ['webinars', '/webinars/{webinarId}/status', 'PUT'] as const
}

export function usePutWebinarsWebinarIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebinarsWebinarIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webinars>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.webinars>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webinars>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webinars(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebinarsWebinarIdTrackingSourcesKey(
  params: Parameters<typeof client.webinars>[0],
) {
  return ['webinars', '/webinars/{webinarId}/tracking_sources', params] as const
}

export function useGetWebinarsWebinarIdTrackingSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['tracking_sources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdTrackingSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).tracking_sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebinarsWebinarIdTrackingSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webinars>['tracking_sources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebinarsWebinarIdTrackingSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webinars(params).tracking_sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
